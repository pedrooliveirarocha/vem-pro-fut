// Cole aqui os links diretos oficiais dos arquivos publicados.
const DOWNLOAD_ANDROID_URL = "https://github.com/pedrooliveirarocha/vem-pro-fut/releases/download/v1.1.0/VemProFut.-.Android.apk";
const DOWNLOAD_WINDOWS_URL = "https://github.com/pedrooliveirarocha/vem-pro-fut/releases/download/v1.1.0/VemProFut.-.Windows.zip";

function directDownload(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

const downloads = {
  android: directDownload(DOWNLOAD_ANDROID_URL),
  windows: directDownload(DOWNLOAD_WINDOWS_URL),
};

for (const link of document.querySelectorAll("[data-download]")) {
  const platform = link.dataset.download;
  const url = downloads[platform];
  const status = document.querySelector('[data-status="' + platform + '"]');
  if (url) {
    link.href = url;
    if (status) status.hidden = true;
    continue;
  }
  link.addEventListener("click", (event) => {
    if (!status) return;
    event.preventDefault();
    status.textContent = "O link oficial para esta plataforma ainda nÃ£o foi publicado.";
    status.focus();
  });
}

const format = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" });
for (const version of document.querySelectorAll(".version time[datetime]")) {
  const date = new Date(version.dateTime + "T00:00:00Z");
  if (!Number.isNaN(date.valueOf())) version.textContent = format.format(date);
}



