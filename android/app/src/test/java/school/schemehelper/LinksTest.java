package school.schemehelper;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import org.junit.Test;

/** The Android app opens only official links. The good links are read from our real data, as in tests/desktop.test.ts. */
public class LinksTest {

    @Test
    public void everyLinkInOurDataOpens() throws IOException {
        StringBuilder data = new StringBuilder();
        for (String file : new String[] { "data/schemes.json", "data/pathways.json", "screens/Home.tsx" }) {
            data.append(new String(Files.readAllBytes(Paths.get("../../src", file)), "UTF-8")).append('\n');
        }
        List<String> links = new ArrayList<>();
        Matcher website = Pattern.compile("https?://[^\"'\\s)]+").matcher(data);
        while (website.find()) links.add(website.group());
        assertTrue(links.size() > 20);
        Matcher contact = Pattern.compile("\"value\": \"([^\"]+)\", \"type\": \"(phone|email)\"").matcher(data);
        int contacts = 0;
        while (contact.find()) {
            links.add((contact.group(2).equals("email") ? "mailto:" : "tel:") + contact.group(1));
            contacts++;
        }
        assertEquals(4, contacts);
        for (String link : links) assertTrue(link, Links.mayOpenOutside(link));
    }

    @Test
    public void anythingElseIsRefused() {
        for (String bad : new String[] {
            "https://example.com", "http://pmkisan.gov.in", "https://pmkisan.gov.in.example.com", "https://fakegov.in",
            "https://pmkisan.gov.in@example.com", "https://example.com\\@pmkisan.gov.in", "https://example.com/?x=.gov.in",
            "file:///data/x", "content://contacts/1", "intent://x#Intent;end", "javascript:alert(1)", "mailto:a@b.in?body=x", "tel:", "tel:*21*123#", "",
        }) assertFalse(bad, Links.mayOpenOutside(bad));
    }
}
