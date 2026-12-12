// ===== 九宫格模板 =====

var templates = {
    // 一：不同色彩
    color: [
        { name: "红色主题", color: "#ff1e00" },
        { name: "橙色主题", color: "#ff5100" },
        { name: "黄色主题", color: "#fff700" },
        { name: "绿色主题", color: "#22ff00" },
        { name: "青色主题", color: "#00d0ff" },
        { name: "蓝色主题", color: "#003cff" },
        { name: "紫色主题", color: "#9a0deb" },
        { name: "白色主题", color: "#ffffff" },
        { name: "黑色主题", color: "#000000" }
    ],

     // 二：音乐风格
    music: [
        { name: "摇滚", color: "#873E42" },
        { name: "爵士", color: "#A88651" },
        { name: "古典", color: "#6F7691" },
        { name: "电子", color: "#477F91" },
        { name: "民谣", color: "#9A845C" },
        { name: "流行", color: "#C27A91" },
        { name: "金属", color: "#555B64" },
        { name: "蓝调", color: "#55739A" },
        { name: "氛围", color: "#817B9F" }
    ],

     // 三：人生路标
    meaning: [
        { name: "最喜欢的专辑", color: "#9BAF82" },
        { name: "听的最多的专辑", color: "#6E9E9B" },
        { name: "工作学习时最爱", color: "#B88659" },
        { name: "emo时最爱", color: "#8296B2" },
        { name: "开心时最爱", color: "#A4B9C6" },
        { name: "雨天最喜欢听", color: "#D1B66F" },
        { name: "最想推荐给别人的", color: "#B77968" },
        { name: "风评一般但你很喜欢", color: "#51546F" },
        { name: "最近最喜欢的一张", color: "#565E91" }
    ],

    // 四：个人风格
    mine: [
        { name: "House", color: "#9BAF82" },
        { name: "breakbeat", color: "#6E9E9B" },
        { name: "indie electronic", color: "#B88659" },
        { name: "Shoegaze", color: "#8296B2" },
        { name: "Emo Rock", color: "#A4B9C6" },
        { name: "Indie Rock", color: "#D1B66F" },
        { name: "J-rock", color: "#B77968" },
        { name: "Bass Music", color: "#51546F" },
        { name: "Post-Rock", color: "#565E91" }
    ]

};


// ===== 获取网站元素 =====

var templateSelect = document.getElementById("template-select")
var gridItems = document.querySelectorAll(".grid-item")
var searchForm = document.getElementById("search-form")
var searchInput = document.getElementById("search-input")
var searchResult = document.getElementById("search-result")
var selectTip = document.getElementById("select-tip");
var selectedAlbum = null;

// ===== 模板切换 =====
function changeTemplate(templateName) {
    var selectedTemplate = templates[templateName]
    gridItems.forEach(function(item, index) {
        var theme = selectedTemplate[index]
        item.querySelector(".theme-name").textContent = theme.name
        item.style.backgroundColor = theme.color

        item.style.color = theme.color === "#000000" ? "#ffffff" : "#333333";
    })
}

// ===== 获取用户选择 =====
templateSelect.addEventListener("change", function() {
    var selectedName = templateSelect.value
    changeTemplate(selectedName)
})


changeTemplate("color")

// ===== Apple专辑搜索 =====
var foundAlbums = [];

function handleAlbumSearch(data) {
    foundAlbums = [];

    for (var i = 0; i < data.results.length; i++) {

        var album = data.results[i];

        foundAlbums.push({
            name: album.collectionName,
            artist: album.artistName,
            cover: album.artworkUrl100
        });

    }

    searchResult.innerHTML = "";

    if (foundAlbums.length === 0) {
        searchResult.innerHTML = "<p>没有找到相关专辑</p>";
        return;
    }

    // 显示搜索结果
    for (var j = 0; j < foundAlbums.length; j++) {

        var album = foundAlbums[j];

        searchResult.innerHTML +=
            "<div class='search-item' data-index='" + j + "'>" +
                "<img src='" + album.cover + "' width='80' alt='专辑封面'>" +
                "<h3>" + album.name + "</h3>" +
                "<p>" + album.artist + "</p>" +
            "</div>";

    }
}


// 向 Apple 发送搜索请求
function searchAlbums(keyword) {

    searchResult.innerHTML = "<p>正在搜索...</p>";

    var script = document.createElement("script");

    script.src =
        "https://itunes.apple.com/search?term=" +
        encodeURIComponent(keyword) +
        "&entity=album&limit=10&callback=handleAlbumSearch";

    script.onerror = function() {
        searchResult.innerHTML = "<p>搜索失败，请检查网络连接</p>";
    };

    document.body.appendChild(script);

}


// ===== 获取搜索操作 =====

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    var keyword = searchInput.value.trim();

    if (keyword === "") {
        searchResult.innerHTML = "<p>请输入专辑名称或艺术家</p>";
        return;
    }

    searchAlbums(keyword);
})

// ===== 选择专辑 =====

searchResult.addEventListener("click", function(event) {
    var item = event.target.closest(".search-item");

    if (item === null) {
        return;
    }

    var index = item.getAttribute("data-index");
    selectedAlbum = foundAlbums[index];

    selectTip.textContent = "已选择：" + selectedAlbum.name + "，请点击九宫格中的位置";
});

// ===== 将专辑添加到九宫格 =====

gridItems.forEach(function(item) {
    item.addEventListener("click", function() {

        if (selectedAlbum === null) {
            return;
        }

        var albumInfo = item.querySelector(".album-info");

        albumInfo.innerHTML =
            "<img src='" + selectedAlbum.cover + "' alt='专辑封面'>" +
            "<h4>" + selectedAlbum.name + "</h4>" +
            "<p>" + selectedAlbum.artist + "</p>";

        selectedAlbum = null;

        selectTip.textContent = "添加成功";

    });
});