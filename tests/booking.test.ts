describe("booking form validation", () => {
  it("requires a client name and service", () => {
    const valid = (name: string, service: string) => Boolean(name.trim() && service.trim());
    expect(valid("", "Bridal makeup")).toBe(false);
    expect(valid("Sara", "Bridal makeup")).toBe(true);
  });
});