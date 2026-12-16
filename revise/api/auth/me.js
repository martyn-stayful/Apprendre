import { route, ok } from '../_lib/http.js';
import { withAuth } from '../_lib/auth.js';
export default route('GET', withAuth(async (req, res, user) => ok(res, { user })));
