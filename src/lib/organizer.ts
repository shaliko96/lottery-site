export const ORGANIZER_HEADER = "x-organizer-passcode";

export const isOrganizerAuthorized = (passcode: string | null) => {
  if (!passcode) {
    return false;
  }

  const expectedPasscode = process.env.ORGANIZER_PASSCODE;
  return Boolean(expectedPasscode) && passcode === expectedPasscode;
};
