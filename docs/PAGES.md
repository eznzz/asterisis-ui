# Public preview deployment

Enable Settings → Pages → Build and deployment → Source → GitHub Actions in asterisis-ui. Run Foundation browser checks on main (workflow_dispatch) if the initial push ran before activation. Successful browser checks are mandatory before uploading and deploying the preview. Pull requests never deploy. Only preview, theme, required pinned UMDS tokens and Inter assets with OFL notice, root redirect, license and revision.txt are staged. No VDMS source, git history or fixtures are published by this workflow. Relative links preserve the project subpath.

Expected URL: https://eznzz.github.io/asterisis-ui/ (redirects to preview/). Verify revision.txt against the successful deployment SHA and visually inspect the actual page. No claim of deployment until verified. The owner-requested public preview uses the pinned UMDS assets only; no general upstream redistribution license was identified, so do not infer broader redistribution rights.


During ASTERISIS-03.1 the public root opens `preview/#companies`; the Foundation scaffold remains accessible at `preview/#overview`. Verify the deployed revision before visual acceptance.
