// One build-time switch for the redesigned pages and their shared navigation.
// Set DEWANK_HOME_PREVIEW=0 to build the legacy design for rollback.
export const sharedFrameEnabled = process.env.DEWANK_HOME_PREVIEW !== "0";
