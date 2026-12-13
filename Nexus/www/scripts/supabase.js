import { createClient } from "@supabase/supabase-js";

const supabaseUrl="https://acvjqdkhpxhjftsxsxbc.supabase.co"
const supabaseKey = "sb_publishable_P8tivVftgQn4gsby9LIbgg_WRo7vquf";


export const supabase = createClient(supabaseUrl, supabaseKey);


// Testar ligação ao Supabase
export async function testConnection() {
    const { data, error } = await supabase
        .from("test_connection")
        .select("*");

    if (error) {
        console.log("Resposta do Supabase:", error.message);
        return;
    }

    console.log("Ligação ao Supabase bem-sucedida!", data);
}