package school.schemehelper;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebStorage;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.SystemBarStyle;
import androidx.core.splashscreen.SplashScreen;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;

/**
 * The Android app. Capacitor's BridgeActivity opens a WebView (a browser page without a browser around it)
 * and shows the same website files that are also online, but from inside the app.
 * The questions, the AI and the languages are all inside those files. Nothing here knows the answers.
 * This class adds only three things: safe links, the phone's Back button, and a clean delete.
 */
public class MainActivity extends BridgeActivity {

    private static final String OUR_PAGES = "https://localhost/"; // Capacitor's name for the files inside the app

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);
        SystemBarStyle whiteSymbolsOnGreen = SystemBarStyle.dark(Color.parseColor("#0F4C4A"));
        EdgeToEdge.enable(this, whiteSymbolsOnGreen, whiteSymbolsOnGreen);
        if (bridge == null) return; // the phone has no WebView; Capacitor shows a message
        bridge.setWebViewClient(new OurPage(bridge));
        getOnBackPressedDispatcher().addCallback(this, backButton);
    }

    /** Back goes one screen back. On the first screen it closes the app, which also forgets the answers. */
    private final OnBackPressedCallback backButton = new OnBackPressedCallback(true) {
        @Override
        public void handleOnBackPressed() {
            WebView page = bridge.getWebView();
            String address = page.getUrl();
            String screen = address == null ? null : Uri.parse(address).getFragment(); // the part after #
            boolean firstScreen = screen == null || screen.equals("/") || screen.equals("/start");
            if (firstScreen || !page.canGoBack()) finishAndRemoveTask();
            else page.goBack();
        }
    };

    private class OurPage extends BridgeWebViewClient {

        OurPage(Bridge bridge) {
            super(bridge);
        }

        /** Official links open in the phone's own browser. The app itself never leaves our own pages. */
        @Override
        public boolean shouldOverrideUrlLoading(WebView page, WebResourceRequest request) {
            String address = request.getUrl().toString();
            if (address.startsWith(OUR_PAGES)) return false;
            if (Links.mayOpenOutside(address)) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, request.getUrl()));
                } catch (ActivityNotFoundException nothingInstalled) {
                    // For example a tablet without a phone app: the number is still on the screen to read.
                }
            }
            return true; // "true" means: do not open it inside our app
        }

        /** Android calls this after every change of screen. */
        @Override
        public void doUpdateVisitedHistory(WebView page, String address, boolean isReload) {
            super.doUpdateVisitedHistory(page, address, isReload);
            cleanStorageFile();
        }
    }

    @Override
    public void onPause() { // the user leaves the app
        cleanStorageFile();
        super.onPause();
    }

    /**
     * "Delete my answers" empties the page's storage. But the storage file on the phone could keep the old words
     * for some time, like a pencil mark that was only crossed out. So whenever the storage has become empty, we
     * let Android write a clean file. If the user chose "Remember on this device", nothing is touched.
     */
    private boolean mayHoldOldAnswers = true; // also true after a start, in case the phone was switched off suddenly

    private void cleanStorageFile() {
        if (bridge == null) return;
        bridge.getWebView().evaluateJavascript("localStorage.length", saved -> {
            if (!"0".equals(saved)) {
                mayHoldOldAnswers = true;
            } else if (mayHoldOldAnswers) {
                WebStorage.getInstance().deleteAllData();
                mayHoldOldAnswers = false;
            }
        });
    }
}
