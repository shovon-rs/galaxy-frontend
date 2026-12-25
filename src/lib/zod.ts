import { z } from "zod";

// Zod normally tests whether it may build code at run time. The site's security rules forbid that,
// and Firefox reports the attempt as an error.
z.config({ jitless: true });

export { z };
