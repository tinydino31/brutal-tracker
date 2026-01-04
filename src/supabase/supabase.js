import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://uomowovuwttenpdyltrx.supabase.co";
const supabaseKey = "sb_publishable_Ew6U1hn7TVUVKloTctXgoA_0VVj6J5z";

export const supabase = createClient(supabaseUrl, supabaseKey);
