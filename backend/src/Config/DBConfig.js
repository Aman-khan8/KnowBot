import pg from "pg"
const {Pool} = pg

const pool = new Pool({

   connectionString: process.env.Supabase_connection_string,
});

if(pool){
    console.log("Database connected successfully")
}

export default pool;