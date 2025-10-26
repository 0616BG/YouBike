document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#searchForm");
  const keyword = document.querySelector("#keywords");
  const resultList = document.querySelector("#result");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // 阻止表單跳頁

    const keywordValue = keyword.value.trim(); //.trim() 去掉字串前後的空白
    if (!keywordValue) return;

    resultList.innerHTML = "";

    const url =
      "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json";

    fetch(url)
      .then((resp) => {
        return resp
          .json()

          .then((data) => {
            const filtered = data.filter((station) =>
              station.ar.includes(keywordValue)
            );

            filtered.forEach((station) => {
              const li = document.createElement("li");
              li.innerHTML = `${station.sna.replace(
                "YouBike2.0_",
                ""
              )} ｜可租數量：${
                station.available_rent_bikes
              }<br><span class="address"> ${station.ar}`;
              resultList.appendChild(li);
            });
          });
      })

      .catch((error) => {
        resultList.innerHTML = "<p>讀取資料失敗，請稍後再試。</p>";
        console.error(error);
      });
  });
});
