package com.luminanima.lumiatarot;

import android.app.Activity;
import androidx.annotation.NonNull;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.gms.ads.rewarded.ServerSideVerificationOptions;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Rewarded ads for Lumia Tarot: Google's consent form (UMP) and one rewarded ad per call.
 * Nothing here runs when the app starts; the SDK is only touched when the user asks for an ad.
 */
@CapacitorPlugin(name = "LumiaAds")
public class LumiaAdsPlugin extends Plugin {

    private static final String TEST_REWARDED_ID = "ca-app-pub-3940256099942544/5224354917"; // Google's public test unit
    private final AtomicBoolean sdkStarted = new AtomicBoolean(false);

    /** Shows the EU consent form when needed, then starts the ads SDK. Resolves { canRequestAds }. */
    @PluginMethod
    public void prepare(PluginCall call) {
        Activity activity = getActivity();
        if (activity == null) {
            call.reject("No activity");
            return;
        }
        ConsentInformation info = UserMessagingPlatform.getConsentInformation(activity);
        ConsentRequestParameters params = new ConsentRequestParameters.Builder().build();
        activity.runOnUiThread(() ->
            info.requestConsentInfoUpdate(
                activity,
                params,
                () ->
                    UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity, formError -> {
                        startSdk();
                        JSObject r = new JSObject();
                        r.put("canRequestAds", info.canRequestAds());
                        call.resolve(r);
                    }),
                requestError -> {
                    // Consent service unreachable: use what was stored before (outside the EU this is "can request").
                    startSdk();
                    JSObject r = new JSObject();
                    r.put("canRequestAds", info.canRequestAds());
                    call.resolve(r);
                }
            )
        );
    }

    private void startSdk() {
        if (sdkStarted.compareAndSet(false, true)) {
            new Thread(() -> MobileAds.initialize(getContext(), status -> {})).start();
        }
    }

    /** Loads and shows one rewarded ad. Resolves { rewarded: true|false }. */
    @PluginMethod
    public void showRewarded(PluginCall call) {
        Activity activity = getActivity();
        if (activity == null) {
            call.reject("No activity");
            return;
        }
        final boolean testing = call.getBoolean("testing", true);
        final String adId = testing ? TEST_REWARDED_ID : call.getString("adId", "");
        final String userId = call.getString("userId", "");
        final String customData = call.getString("customData", "");
        startSdk();
        activity.runOnUiThread(() ->
            RewardedAd.load(
                activity,
                adId,
                new AdRequest.Builder().build(),
                new RewardedAdLoadCallback() {
                    @Override
                    public void onAdLoaded(@NonNull RewardedAd ad) {
                        ad.setServerSideVerificationOptions(
                            new ServerSideVerificationOptions.Builder().setUserId(userId).setCustomData(customData).build()
                        );
                        final AtomicBoolean earned = new AtomicBoolean(false);
                        ad.setFullScreenContentCallback(
                            new FullScreenContentCallback() {
                                @Override
                                public void onAdDismissedFullScreenContent() {
                                    JSObject r = new JSObject();
                                    r.put("rewarded", earned.get());
                                    call.resolve(r);
                                }

                                @Override
                                public void onAdFailedToShowFullScreenContent(@NonNull AdError error) {
                                    call.reject("show_failed: " + error.getMessage());
                                }
                            }
                        );
                        ad.show(activity, rewardItem -> earned.set(true));
                    }

                    @Override
                    public void onAdFailedToLoad(@NonNull LoadAdError error) {
                        call.reject("load_failed: " + error.getMessage());
                    }
                }
            )
        );
    }

    /** Lets the user change their ad consent (EU). */
    @PluginMethod
    public void privacyOptions(PluginCall call) {
        Activity activity = getActivity();
        if (activity == null) {
            call.reject("No activity");
            return;
        }
        activity.runOnUiThread(() ->
            UserMessagingPlatform.showPrivacyOptionsForm(activity, formError -> {
                if (formError != null) call.reject(formError.getMessage());
                else call.resolve();
            })
        );
    }
}
