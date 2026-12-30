import { describe, expect, it } from "vitest";
import {
  canChangeVerification,
  canCreatePlace,
  canUpdatePlace,
  canViewAdminListings,
  isDirectoryStaffRole,
} from "../place-permissions";

describe("canViewAdminListings (peran x izin)", () => {
  it.each([
    ["admin", true],
    ["kurator", true],
    ["editor", true],
    ["pengguna", false],
    ["hacker", false],
    ["", false],
  ])("role %s → %s", (role, expected) => {
    expect(canViewAdminListings(role)).toBe(expected);
  });
});

describe("canCreatePlace / canUpdatePlace (admin|kurator|editor)", () => {
  it.each([
    ["admin", true],
    ["kurator", true],
    ["editor", true],
    ["pengguna", false],
    ["superadmin", false],
  ])("role %s dapat membuat & memperbarui tempat = %s", (role, expected) => {
    expect(canCreatePlace(role)).toBe(expected);
    expect(canUpdatePlace(role)).toBe(expected);
  });
});

describe("canChangeVerification (hanya admin|kurator)", () => {
  it.each([
    ["admin", true],
    ["kurator", true],
    ["editor", false],
    ["pengguna", false],
    ["owner", false],
  ])("role %s → %s", (role, expected) => {
    expect(canChangeVerification(role)).toBe(expected);
  });
});

describe("isDirectoryStaffRole", () => {
  it.each([
    ["admin", true],
    ["kurator", true],
    ["editor", true],
    ["pengguna", false],
    ["unknown", false],
  ])("role %s staf direktori = %s", (role, expected) => {
    expect(isDirectoryStaffRole(role)).toBe(expected);
  });
});
