const createChunking = (text, maxWords = 500, overlapWords = 50) => {
  if (typeof text !== "string") {
    throw new TypeError("text must be a string");
  }

  if (!Number.isInteger(maxWords) || maxWords < 1) {
    throw new TypeError("maxWords must be a positive integer");
  }

  if (!Number.isInteger(overlapWords) || overlapWords < 0) {
    throw new TypeError("overlapWords must be a non-negative integer");
  }

  if (overlapWords >= maxWords) {
    throw new RangeError("overlapWords must be smaller than maxWords");
  }

  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const blocks = [];
  const headingStack = [];
  let paragraphLines = [];

  const flushParagraph = () => {
    const paragraph = paragraphLines.join(" ").replace(/\s+/g, " ").trim();
    paragraphLines = [];

    if (paragraph) {
      blocks.push({
        heading: headingStack.filter(Boolean).join(" > "),
        text: paragraph,
      });
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
const headingMatch = trimmed.match(
  /^(#{1,6}\s+.+|\d+(?:\.\d+)*[.)]?\s+[A-Z][^.!?]{1,80})$/
);

    if (headingMatch) {
      flushParagraph();

   
const headingText = headingMatch[0].replace(/^#{1,6}\s+/, "").trim();

const level = headingMatch[0].match(/^#+/)
  ? headingMatch[0].match(/^#+/)[0].length
  : (headingText.match(/^\d+(?:\.\d+)*/) || ["1"])[0].split(".").length;

headingStack.length = level - 1;
headingStack[level - 1] = headingText;

      continue;
    }

    if (!trimmed) {
      flushParagraph();
      continue;
    }

    // Keep list items as separate blocks.
    if (/^(?:[-*+]|\d+[.)])\s+/.test(trimmed)) {
      flushParagraph();
      blocks.push({
        heading: headingStack.filter(Boolean).join(" > "),
        text: trimmed,
      });
      continue;
    }

    paragraphLines.push(trimmed);
  }

  flushParagraph();

  const chunks = [];
  let currentHeading = "";
  let currentWords = [];

  const addChunk = (words, heading) => {
    const body = words.join(" ").trim();
    if (!body) return;

    chunks.push(heading ? `${heading}\n\n${body}` : body);
  };

  for (const block of blocks) {
    const blockWords = block.text.split(/\s+/);

    if (currentWords.length > 0 && block.heading !== currentHeading) {
      addChunk(currentWords, currentHeading);
      currentWords = [];
    }

    currentHeading = block.heading;

    let remainingWords = blockWords;

    while (remainingWords.length > 0) {
      const available = maxWords - currentWords.length;
      const count = Math.min(available, remainingWords.length);

      currentWords.push(...remainingWords.slice(0, count));
      remainingWords = remainingWords.slice(count);

      if (currentWords.length >= maxWords && remainingWords.length > 0) {
        addChunk(currentWords, currentHeading);
        currentWords = currentWords.slice(-overlapWords);
      }
    }
  }

  if (currentWords.length > 0) {
    addChunk(currentWords, currentHeading);
  }
  for (let [index, chunk] of chunks.entries()) {
  console.log(`Chunk ${index}:`, chunk);
}
  return chunks;
};

export default createChunking;