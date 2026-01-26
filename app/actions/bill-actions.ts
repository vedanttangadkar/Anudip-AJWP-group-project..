"use server";

interface SendBillResult {
  success: boolean;
  message: string;
  method?: "whatsapp" | "sms";
}

interface BillData {
  id: string;
  customerName: string;
  customerPhone: string;
  total: number;
  dueDate: string;
  pdfUrl?: string;
}

export async function sendBillToCustomer(bill: BillData): Promise<SendBillResult> {
  // Validate phone number
  const phoneRegex = /^\+?[1-9]\d{9,14}$/;
  const cleanPhone = bill.customerPhone.replace(/[\s-]/g, "");
  
  if (!phoneRegex.test(cleanPhone)) {
    return {
      success: false,
      message: "Invalid phone number format",
    };
  }

  // In production, this would integrate with:
  // 1. WhatsApp Business API (Twilio, MessageBird, etc.)
  // 2. SMS Gateway API (Twilio, MSG91, etc.)
  
  try {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Format the message
    const message = `
Dear ${bill.customerName},

Your invoice ${bill.id} of ₹${bill.total.toLocaleString()} is ready.
Due Date: ${new Date(bill.dueDate).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })}

Download your invoice: ${bill.pdfUrl || "[Invoice Link]"}

Thank you for choosing Oxipure!

For any queries, contact us at:
Phone: +91 98765 43210
Email: info@oxipure.com
    `.trim();

    // Log the message (in production, this would be sent via API)
    console.log("[v0] Sending bill to customer:", {
      phone: cleanPhone,
      billId: bill.id,
      message,
    });

    // Simulate successful send
    // In production, you would make actual API calls here:
    // 
    // For WhatsApp (using Twilio):
    // const twilio = require('twilio')(accountSid, authToken);
    // await twilio.messages.create({
    //   body: message,
    //   from: 'whatsapp:+14155238886',
    //   to: `whatsapp:${cleanPhone}`
    // });
    //
    // For SMS (using MSG91):
    // await fetch('https://api.msg91.com/api/v5/flow/', {
    //   method: 'POST',
    //   headers: { 'authkey': process.env.MSG91_AUTH_KEY },
    //   body: JSON.stringify({ ... })
    // });

    return {
      success: true,
      message: `Bill sent successfully to ${bill.customerPhone}`,
      method: "whatsapp",
    };
  } catch (error) {
    console.error("[v0] Error sending bill:", error);
    return {
      success: false,
      message: "Failed to send bill. Please try again later.",
    };
  }
}

export async function sendBillReminder(bill: BillData): Promise<SendBillResult> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const message = `
Dear ${bill.customerName},

This is a reminder that your invoice ${bill.id} of ₹${bill.total.toLocaleString()} is due on ${new Date(bill.dueDate).toLocaleDateString("en-IN")}.

Please make the payment at your earliest convenience.

Thank you,
Oxipure Team
    `.trim();

    console.log("[v0] Sending payment reminder:", {
      phone: bill.customerPhone,
      billId: bill.id,
    });

    return {
      success: true,
      message: `Payment reminder sent to ${bill.customerPhone}`,
      method: "sms",
    };
  } catch (error) {
    console.error("[v0] Error sending reminder:", error);
    return {
      success: false,
      message: "Failed to send reminder. Please try again.",
    };
  }
}

export async function generateBillPDF(billId: string): Promise<{ success: boolean; url?: string; message?: string }> {
  try {
    // In production, this would generate actual PDF using libraries like:
    // - @react-pdf/renderer
    // - puppeteer
    // - jsPDF
    
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    // Return a mock URL (in production, this would be a real Vercel Blob URL or S3 URL)
    const pdfUrl = `https://oxipure.com/invoices/${billId}.pdf`;
    
    return {
      success: true,
      url: pdfUrl,
    };
  } catch (error) {
    console.error("[v0] Error generating PDF:", error);
    return {
      success: false,
      message: "Failed to generate PDF",
    };
  }
}
