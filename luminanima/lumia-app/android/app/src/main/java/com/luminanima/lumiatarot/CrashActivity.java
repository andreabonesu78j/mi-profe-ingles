package com.luminanima.lumiatarot;

import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.graphics.Color;
import android.os.Bundle;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

/** Runs in its own process, so it opens even when the main app cannot start. */
public class CrashActivity extends Activity {
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        String trace = getIntent().getStringExtra("trace");
        if (trace == null) trace = "(sin detalles)";
        final String text = trace;
        int pad = (int) (16 * getResources().getDisplayMetrics().density);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setPadding(pad, pad * 3, pad, pad * 2);
        root.setBackgroundColor(Color.WHITE);

        TextView title = new TextView(this);
        title.setText("Lumia Tarot se ha cerrado por un error.\nPulsa «Compartir» y envía este texto al desarrollador.");
        title.setTextColor(Color.BLACK);
        title.setTextSize(16);
        root.addView(title);

        Button share = new Button(this);
        share.setText("Compartir");
        share.setOnClickListener(v -> {
            Intent s = new Intent(Intent.ACTION_SEND);
            s.setType("text/plain");
            s.putExtra(Intent.EXTRA_SUBJECT, "Error Lumia Tarot");
            s.putExtra(Intent.EXTRA_TEXT, text);
            startActivity(Intent.createChooser(s, "Compartir error"));
        });
        root.addView(share);

        Button copy = new Button(this);
        copy.setText("Copiar");
        copy.setOnClickListener(v -> {
            ClipboardManager cm = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
            cm.setPrimaryClip(ClipData.newPlainText("error", text));
            Toast.makeText(this, "Copiado", Toast.LENGTH_SHORT).show();
        });
        root.addView(copy);

        ScrollView sv = new ScrollView(this);
        TextView body = new TextView(this);
        body.setText(text);
        body.setTextColor(Color.DKGRAY);
        body.setTextSize(11);
        body.setTextIsSelectable(true);
        sv.addView(body);
        root.addView(sv, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
        setContentView(root);
    }
}
