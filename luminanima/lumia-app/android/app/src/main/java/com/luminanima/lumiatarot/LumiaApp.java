package com.luminanima.lumiatarot;

import android.app.Application;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.io.PrintWriter;
import java.io.StringWriter;

/** Catches a crash anywhere in the app (even before the first screen) and shows its details. */
public class LumiaApp extends Application {

    @Override
    protected void attachBaseContext(Context base) {
        super.attachBaseContext(base);
        String proc = Build.VERSION.SDK_INT >= 28 ? Application.getProcessName() : "";
        if (proc != null && proc.endsWith(":crash")) return;
        final Context ctx = base;
        Thread.setDefaultUncaughtExceptionHandler((thread, err) -> {
            try {
                StringWriter sw = new StringWriter();
                err.printStackTrace(new PrintWriter(sw));
                String ver = "?";
                try { ver = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0).versionName; } catch (Throwable ignored) { }
                String info = "Lumia Tarot " + ver + "\n"
                        + Build.MANUFACTURER + " " + Build.MODEL + ", Android " + Build.VERSION.RELEASE
                        + " (API " + Build.VERSION.SDK_INT + ")\nhilo: " + thread.getName() + "\n\n" + sw;
                Intent i = new Intent(ctx, CrashActivity.class);
                i.putExtra("trace", info);
                i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
                ctx.startActivity(i);
            } catch (Throwable ignored) { }
            android.os.Process.killProcess(android.os.Process.myPid());
            System.exit(10);
        });
    }
}
