<?php
declare(strict_types=1);
ini_set('display_errors','0');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Content-Type: application/json; charset=utf-8');
function reply(array $result,int $status=200):never{
 http_response_code($status);
 echo json_encode($result,JSON_THROW_ON_ERROR);
 exit;
}
set_exception_handler(static function(Throwable $ex){
 error_log('GATS: '.$ex->getMessage());
 reply(['error'=>'Usługa niedostępna'],503);
});
$private=dirname(__DIR__).'/gats-private';
$mode=$_GET['op']??'';
function db(string $private): PDO{
 umask(0077);
 $pdo=new PDO('sqlite:'.$private.'/visitors.sqlite',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
 $pdo->exec('PRAGMA busy_timeout=3500');
 $pdo->exec('CREATE TABLE IF NOT EXISTS visitors(id INTEGER PRIMARY KEY, token TEXT UNIQUE NOT NULL, first_seen INTEGER NOT NULL,last_seen INTEGER NOT NULL)');
 return $pdo;
}
if($mode==='panel'){
 $secret=@file_get_contents($private.'/admin.txt');
 if(!$secret||strlen(trim($secret))<20)reply(['error'=>'Panel wyłączony'],404);
 if(($_SERVER['PHP_AUTH_USER']??'')!=='gats'||!hash_equals(trim($secret),$_SERVER['PHP_AUTH_PW']??'')){
  header('WWW-Authenticate: Basic realm="GATS"');reply(['error'=>'Brak dostępu'],401);
 }
 $db=db($private);
 $page=max(1,min(100000,(int)($_GET['p']??1)));$skip=50*($page-1);
 $n=(int)$db->query('SELECT COUNT(*) FROM visitors')->fetchColumn();
 header('Content-Type: text/html; charset=utf-8');
 date_default_timezone_set('Europe/Warsaw');
 echo '<!doctype html><html lang="pl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GATS • Statystyki</title><style>body{font:16px system-ui;margin:6vw auto;padding:16px;max-width:760px;background:#faf6ec}table{width:100%;text-align:left}td,th{padding:10px 0;border-bottom:1px solid #d5c6a9}</style><a href="./">GATS</a><h1>Unikalne przeglądarki · '.$n.'</h1><table><tr><th>Nr</th><th>Pierwsza wizyta</th><th>Ostatnia wizyta</th></tr>';
 foreach($db->query('SELECT id,first_seen,last_seen FROM visitors ORDER BY last_seen DESC,id DESC LIMIT 50 OFFSET '.$skip) as $row){
 echo '<tr><td>'.(int)$row['id'].'</td><td>'.date('d.m.Y H:i',$row['first_seen']).'</td><td>'.date('d.m.Y H:i',$row['last_seen']).'</td></tr>';
 }
 echo '</table>';
 if($page>1)echo '<a href="?op=panel&amp;p='.($page-1).'">Wstecz</a> ';
 if($skip+50<$n)echo '<a href="?op=panel&amp;p='.($page+1).'">Dalej</a>';
 exit;
}
if($_SERVER['REQUEST_METHOD']!=='POST'||($_SERVER['HTTP_X_GATS']??'')!=='view'||($_SERVER['HTTP_SEC_FETCH_SITE']??'same-origin')!=='same-origin')reply(['error'=>'Brak dostępu'],403);
if($mode==='quote'){
 if((int)($_SERVER['CONTENT_LENGTH']??0)>131072)reply(['error'=>'Żądanie jest zbyt duże'],413);
 $rates=json_decode(file_get_contents($private.'/cennik.json'),true,512,JSON_THROW_ON_ERROR);
 $raw=file_get_contents('php://input',false,null,0,131073);
 if($raw===false||strlen($raw)>131072)reply(['error'=>'Żądanie jest zbyt duże'],413);
 $items=json_decode($raw,true);
 if(!is_array($items)||count($items)>1000)reply(['error'=>'Lista'],422);
 $low=0;$high=0;$open=false;
 foreach($items as $item){
  $name=$item['name']??null;$qty=$item['qty']??null;
  if(!is_string($name)||!isset($rates[$name])||!(is_int($qty)||is_float($qty))||$qty<=0)reply(['error'=>'Pozycja'],422);
  [$min,$max,$unit]=$rates[$name];
  if(in_array($unit,['szt.','kpl.',''],true)&&floor($qty)!=(float)$qty)reply(['error'=>'Ilość'],422);
  $low+=$qty*$min;$high+=$qty*$max;
  if($max===null)$open=true;
  if(!is_finite($low)||!is_finite($high))reply(['error'=>'Wartość'],422);
 }
 reply(['min'=>$low,'max'=>$open?null:$high]);
}
if(!in_array($mode,['count','join','forget'],true))reply([],404);
$db=db($private);
$token=$_COOKIE['gats_browser']??'';
if(!is_string($token)||!preg_match('/^[a-f0-9]{64}$/D',$token))$token='';
if($mode==='join'&&!$token)$token=bin2hex(random_bytes(32));
if($mode==='forget'||$mode==='join'){
 setcookie('gats_browser',$mode==='join'?$token:'',['expires'=>$mode==='join'?time()+31536000:1,'path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Lax']);
}
if($token){
 $hash=hash('sha256',$token);
 if($mode==='forget'){
  $db->prepare('DELETE FROM visitors WHERE token=?')->execute([$hash]);$token='';
 }else{
  $db->prepare('INSERT INTO visitors(token,first_seen,last_seen) VALUES(?,?,?) ON CONFLICT(token) DO UPDATE SET last_seen=excluded.last_seen')->execute([$hash,time(),time()]);
 }
}
reply(['n'=>(int)$db->query('SELECT COUNT(*) FROM visitors')->fetchColumn(),'joined'=>(bool)$token]);
