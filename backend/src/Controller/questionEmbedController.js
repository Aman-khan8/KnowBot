import pool from "../Config/DBConfig.js";
import createEmbed from "../utility/createEmbeding.js";
import ApiResponse from "../utility/ApiResponse.js";
import createAnswer from "../utility/promptLLm.js";

const QuestionEmbed = async (req, res) => {
  try {
    const { question, botId,history=[] } = req.body;

    if (!question || !botId) {
      return res
        .status(400)
        .json(new ApiResponse(400, "error", "question and botId are required", null));
    }

    const embedding = await createEmbed(question);
    const embeddingValue = `[${embedding.join(",")}]`;

    const query = `
      WITH vector_results AS (
        SELECT
          dc.id AS chunk_id,
          dc.document_id,
          dc.chunk_text,
          ROW_NUMBER() OVER (
            ORDER BY dc.embedding <=> $2::vector
          ) AS rank
        FROM document_chunks dc
        JOIN documents d ON d.id = dc.document_id
        WHERE d.bot_id = $1
          AND dc.embedding IS NOT NULL
        ORDER BY dc.embedding <=> $2::vector
        LIMIT 10
      ),
      keyword_results AS (
        SELECT
          dc.id AS chunk_id,
          dc.document_id,
          dc.chunk_text,
          ROW_NUMBER() OVER (
            ORDER BY ts_rank_cd(
              to_tsvector('english', dc.chunk_text),
              plainto_tsquery('english', $3)
            ) DESC
          ) AS rank
        FROM document_chunks dc
        JOIN documents d ON d.id = dc.document_id
        WHERE d.bot_id = $1
          AND to_tsvector('english', dc.chunk_text)
              @@ plainto_tsquery('english', $3)
        ORDER BY ts_rank_cd(
          to_tsvector('english', dc.chunk_text),
          plainto_tsquery('english', $3)
        ) DESC
        LIMIT 10
      ),
      combined_results AS (
        SELECT chunk_id, document_id, chunk_text, rank FROM vector_results
        UNION ALL
        SELECT chunk_id, document_id, chunk_text, rank FROM keyword_results
      ),
      fused_results AS (
        SELECT
          chunk_id,
          document_id,
          chunk_text,
          SUM(1.0 / (60 + rank)) AS fused_score
        FROM combined_results
        GROUP BY chunk_id, document_id, chunk_text
      )
      SELECT chunk_id, document_id, chunk_text, fused_score
      FROM fused_results
      ORDER BY fused_score DESC
      LIMIT 3;
    `;

    const { rows } = await pool.query(query, [
      botId,
      embeddingValue,
      question,
    ]);

    if (rows.length === 0) {
      return res
        .status(404)
        .json(new ApiResponse(404, "error", "No matching content found", null));
    }

    const context = rows.map((row) => {
        console.log(row)
        return row.chunk_text}).join("\n\n");
    let answer = await createAnswer(context, question, history);

    answer = answer.replace(/--\s*\d+\s+of\s+\d+\s*--/g, "");

    return res
      .status(200)
      .json(new ApiResponse(200, "success", "Answer is generated", answer));
  } catch (err) {
    return res
      .status(500)
      .json(new ApiResponse(500, "error", err.message, null));
  }
};

export default QuestionEmbed;