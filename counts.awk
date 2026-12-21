# Read a dedicated heymicro.org combined access log. Emit only aggregate counts.
BEGIN { split("home pricing install setup-form signup apps setup starter pro", labels) }
$6 == "\"GET" && ($9 == 200 || $9 == 304) && tolower($0) !~ /bot|crawler|spider|preview/ {
  path=$7
  sub(/\?.*/, "", path)
  if (path == "/") count["home"]++
  if (path == "/pricing/") count["pricing"]++
  if (path == "/install/") count["install"]++
  if ($7 == "/feedback/?setup") count["setup-form"]++
  if ($7 ~ /^\/action\.txt\?(signup|apps|setup|starter|pro)$/) count[substr($7,13)]++
}
END { for (i=1; i<=9; i++) print labels[i], count[labels[i]]+0 }
