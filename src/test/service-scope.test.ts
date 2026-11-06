import { describe, expect, it } from "vitest";

import { SERVICES } from "@/lib/content";

describe("services mapped to Udyam certificate activities", () => {
  it("includes exactly the certificate activity codes in the public service catalogue", () => {
    const codes = SERVICES.flatMap((service) => service.registrationCodes).sort();

    expect(codes).toEqual(
      [
        "47912",
        "58202",
        "62013",
        "62020",
        "62099",
        "63119",
        "72100",
        "78100",
        "85499",
        "85500",
      ].sort(),
    );
  });
});
