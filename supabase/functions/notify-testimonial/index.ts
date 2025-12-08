import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface TestimonialNotification {
  author_name: string;
  author_title?: string;
  category?: string;
  quote: string;
  rating: number;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const testimonial: TestimonialNotification = await req.json();
    
    console.log("Received testimonial notification request:", testimonial);

    const stars = "★".repeat(testimonial.rating) + "☆".repeat(5 - testimonial.rating);
    
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Testimonials <onboarding@resend.dev>",
        to: ["delivered@resend.dev"], // Replace with your actual email
        subject: `New Testimonial Submitted - ${testimonial.rating}/5 Stars`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #10b981;">New Testimonial Received!</h1>
            
            <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p style="font-size: 18px; color: #f59e0b; margin: 0 0 10px 0;">${stars}</p>
              <blockquote style="font-style: italic; color: #374151; margin: 0; padding-left: 16px; border-left: 4px solid #10b981;">
                "${testimonial.quote}"
              </blockquote>
            </div>
            
            <div style="margin-top: 20px;">
              <p style="margin: 5px 0;"><strong>From:</strong> ${testimonial.author_name}</p>
              ${testimonial.author_title ? `<p style="margin: 5px 0;"><strong>Title:</strong> ${testimonial.author_title}</p>` : ''}
              ${testimonial.category ? `<p style="margin: 5px 0;"><strong>Category:</strong> ${testimonial.category}</p>` : ''}
            </div>
            
            <div style="margin-top: 30px; padding: 15px; background: #fef3c7; border-radius: 8px;">
              <p style="margin: 0; color: #92400e;">
                <strong>⏳ Action Required:</strong> This testimonial is pending approval. 
                Visit your admin panel to review and approve it.
              </p>
            </div>
          </div>
        `,
      }),
    });

    const data = await emailResponse.json();
    console.log("Email sent successfully:", data);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in notify-testimonial function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
