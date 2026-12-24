import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// =================================
// CORS CONFIGURATION
// =================================

const corsHeaders = {
  "Access-Control-Allow-Origin": "http://localhost:5173",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// =================================
// OPTIONS - CORS PREFLIGHT
// =================================

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders,
  });
}

// =================================
// GET RECENT ACTIVITY
// =================================

export async function GET() {
  try {

    // =================================
    // SUPABASE CONFIGURATION
    // =================================

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!url || !key) {
      return NextResponse.json(
        {
          success: false,
          error: "Supabase environment variables are missing",
        },
        {
          status: 500,
          headers: corsHeaders,
        }
      );
    }

    // =================================
    // CREATE SUPABASE CLIENT
    // =================================

    const supabase = createClient(url, key);

    // =================================
    // FETCH RECENT ACTIVITY
    // =================================

    const { data, error } = await supabase
      .from("activity_logs")
      .select(
        "id, action, description, user_id, created_at"
      )
      .order("created_at", {
        ascending: false,
      })
      .limit(20);

    // =================================
    // HANDLE SUPABASE ERRORS
    // =================================

    if (error) {
      console.error(
        "Supabase activity error:",
        error
      );

      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        {
          status: 500,
          headers: corsHeaders,
        }
      );
    }

    // =================================
    // RETURN ACTIVITY DATA
    // =================================

    return NextResponse.json(
      {
        success: true,
        activities: data || [],
      },
      {
        status: 200,
        headers: corsHeaders,
      }
    );

  } catch (error) {

    // =================================
    // HANDLE SERVER ERRORS
    // =================================

    console.error(
      "Activity API error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
        headers: corsHeaders,
      }
    );
  }
}