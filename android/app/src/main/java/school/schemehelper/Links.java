package school.schemehelper;

import java.net.URI;
import java.net.URISyntaxException;

/**
 * Which links may leave the Android app and open in the phone's own browser, dialler or mail app.
 * This is the same rule as in the Windows app (desktop/links.js). Everything else is refused.
 */
final class Links {

    private Links() {}

    static boolean mayOpenOutside(String address) {
        if (address.matches("tel:\\+?[\\d-]{3,16}") || address.matches("mailto:[\\w.-]+@[\\w.-]+")) return true;
        try {
            URI link = new URI(address);
            String site = link.getHost();
            // Tamil Nadu's health insurance scheme (cmchistn.com) does not use .gov.in
            return "https".equals(link.getScheme()) && site != null && (site.endsWith(".gov.in") || site.equals("www.cmchistn.com"));
        } catch (URISyntaxException notAnAddress) {
            return false;
        }
    }
}
