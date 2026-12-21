import { supabase } from "./supabase";

export type BookingInput = {
  fullName: string; phone: string; email?: string; serviceId: string;
  eventType: string; eventAddress?: string; date: string; time: string;
  locationType: "studio" | "home"; notes?: string;
};

export function validateBooking(input: BookingInput) {
  if (!input.fullName.trim()) return "fullName";
  if (!/^\+?[0-9\s()-]{8,18}$/.test(input.phone.trim())) return "phone";
  if (!input.serviceId) return "service";\n  if (!input.eventType.trim()) return "eventType";\n  if (input.email?.trim() && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input.email.trim())) return "email";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) return "date";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(input.time)) return "time";
  if (input.locationType === "home" && !input.eventAddress?.trim()) return "eventAddress";
  return null;
}

export async function requestBooking(input: BookingInput) {
  const invalid = validateBooking(input);
  if (invalid) throw new Error("Invalid booking field: " + invalid);
  if (!supabase) throw new Error("DEMO_MODE");
  const { data, error } = await supabase.rpc("request_appointment", {
    p_customer_name: input.fullName.trim(), p_phone: input.phone.trim(),
    p_email: input.email?.trim() || null, p_service_slug: input.serviceId,
    p_event_type: input.eventType.trim(), p_event_address: input.eventAddress?.trim() || null,
    p_appointment_date: input.date, p_start_time: input.time,
    p_location_type: input.locationType, p_notes: input.notes?.trim() || null,
  });
  if (error) throw error;
  return data as { reference: string; appointment_id: string };
}
