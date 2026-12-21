import { validateBooking, BookingInput } from "../src/lib/booking";
const valid: BookingInput = {
 fullName:"Sara Amrani",phone:"+212612345678",email:"sara@example.com",serviceId:"bridal",
 eventType:"Wedding",date:"2027-06-12",time:"14:30",locationType:"studio",notes:"",
};
describe("appointment request validation",()=>{
 it("accepts a valid studio booking",()=>expect(validateBooking(valid)).toBeNull());
 it("requires a customer name",()=>expect(validateBooking({...valid,fullName:"  "})).toBe("fullName"));
 it("rejects invalid phone numbers",()=>expect(validateBooking({...valid,phone:"123"})).toBe("phone"));
 it("requires a service",()=>expect(validateBooking({...valid,serviceId:""})).toBe("service"));
 it("requires an event type",()=>expect(validateBooking({...valid,eventType:" "})).toBe("eventType"));
 it("validates optional email when provided",()=>expect(validateBooking({...valid,email:"not-an-email"})).toBe("email"));
 it("validates date and time format",()=>{
  expect(validateBooking({...valid,date:"12/06/2027"})).toBe("date");
  expect(validateBooking({...valid,time:"25:99"})).toBe("time");
 });
 it("requires an address for home service",()=>expect(validateBooking({...valid,locationType:"home",eventAddress:" "})).toBe("eventAddress"));
});
