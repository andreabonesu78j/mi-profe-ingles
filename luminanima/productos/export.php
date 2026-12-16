<?php
define('ABSPATH','/');
function __($s){return $s;} function esc_html__($s){return $s;} function esc_attr($s){return $s;} function esc_html($s){return $s;}
require __DIR__.'/../luna-plugin/luminanima-luna/includes/practica/moon.php'; require __DIR__.'/../luna-plugin/luminanima-luna/includes/practica/rituales.php';
$tz=new DateTimeZone('Europe/Madrid'); $ph=[];
foreach(Luna_Moon::phases_between(strtotime('2027-01-01 00:00 UTC'),strtotime('2028-01-01 00:00 UTC')) as $p){$d=(new DateTime('@'.(int)round($p['ts'])))->setTimezone($tz);$ph[]=['phase'=>$p['phase'],'ts'=>(int)round($p['ts']),'local'=>$d->format('Y-m-d H:i')];}
$svg=[]; foreach([0,0.08,0.25,0.42,0.5,0.58,0.75,0.92] as $f) $svg[(string)$f]=Luna_Moon::svg($f,200,'');
echo json_encode(['rituales'=>luna_rituales(),'full'=>luna_full_moon_names(),'phases'=>$ph,'svg'=>$svg],JSON_UNESCAPED_UNICODE|JSON_PRETTY_PRINT);
