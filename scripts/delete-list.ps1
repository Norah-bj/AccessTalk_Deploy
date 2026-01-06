
$files = @(
"battery--1--1-7.webp",
"create-amazing-mockups-3.webp",
"digital-clock-midnight--1--1-7.webp",
"div--w-layout-grid-.svg",
"ellipse-8.svg",
"frame-1116606599.svg",
"gear-fill-2.svg",
"gear-fill.svg",
"group-346-1.webp",
"group-346.webp",
"group-8-1.webp",
"group-8-2.webp",
"group-8-3.webp",
"group-8.webp",
"group-95-1.webp",
"group-95-2.webp",
"group-95-3.webp",
"group-95.webp",
"icons-for-accessibility-1170x878-removebg-preview-1.webp",
"line-1.webp",
"line-4.webp",
"line-5.webp",
"line.webp",
"muraho-neza--twe-tumeze-neza--mwirirwe--1.svg",
"muraho-neza--twe-tumeze-neza--mwirirwe-.svg",
"mynaui-message-solid.svg",
"rectangle-4292.svg",
"rectangle-4293-1.svg",
"rectangle-4293.svg",
"starlight-3.webp",
"tdesign-houses-1-filled.svg",
"wifi--1--1-7.webp"
)

foreach ($file in $files) {
    $path = "public/$file"
    if (Test-Path $path) {
        Remove-Item -Path $path -Force
        Write-Host "Deleted: $file"
    } else {
        Write-Host "Skipped (not found): $file"
    }
}
