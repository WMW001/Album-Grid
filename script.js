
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


// ===== 初始化网页 =====

function initPage() {

    // 获取网站元素
    var templateSelect = document.getElementById("template-select");
    var gridItems = document.querySelectorAll(".grid-item");
    var searchForm = document.getElementById("search-form");
    var searchInput = document.getElementById("search-input");
    var searchResult = document.getElementById("search-result");
    var selectTip = document.getElementById("select-tip");

    // 保存搜索到的专辑
    var foundAlbums = [];

    // 保存用户当前选择的专辑
    var selectedAlbum = null;


    // ===== 模板切换 =====

    function changeTemplate(templateName) {

        var selectedTemplate = templates[templateName];

        if (!selectedTemplate) {
            return;
        }

        gridItems.forEach(function(item, index) {

            var theme = selectedTemplate[index];

            item.querySelector(".theme-name").textContent = theme.name;

            item.style.backgroundColor = theme.color;

            item.style.color =
                theme.color === "#000000" ? "#ffffff" : "#333333";

        });

    }


    // ===== 获取用户选择 =====

    templateSelect.addEventListener("change", function() {

        var selectedName = templateSelect.value;

        changeTemplate(selectedName);

    });


    // 默认使用颜色主题
    changeTemplate("color");


    // ===== 网易云音乐专辑搜索 =====

    function handleAlbumSearch(data) {

        foundAlbums = [];

        searchResult.innerHTML = "";

        // 检查返回数据
        if (!data || !data.result || !data.result.albums) {

            searchResult.innerHTML =
                "<p>搜索结果格式异常，请检查 API 返回的数据</p>";

            console.log("网易云 API 返回的数据：", data);

            return;
        }

        var albums = data.result.albums;

        // 没有搜索结果
        if (albums.length === 0) {

            searchResult.innerHTML = "<p>没有找到相关专辑</p>";

            return;
        }


        // 整理专辑数据
        for (var i = 0; i < albums.length; i++) {

            var album = albums[i];

            // 获取艺术家名称
            var artistName = "未知艺术家";

            if (album.artist && album.artist.name) {

                artistName = album.artist.name;

            } else if (album.artists && album.artists.length > 0) {

                artistName = album.artists[0].name;

            }

            // 保存统一格式的专辑信息
            foundAlbums.push({

                name: album.name,

                artist: artistName,

                cover: album.picUrl,

                id: album.id

            });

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


    // ===== 向网易云音乐 API 发送搜索请求 =====

    function searchAlbums(keyword) {

        searchResult.innerHTML = "<p>正在搜索...</p>";

        foundAlbums = [];

        selectedAlbum = null;

        selectTip.textContent = "请先搜索并选择一张专辑";


        var url =
            "https://net-prawn-d5gbxb1xeb98c24d6-1571441521.ap-shanghai.app.tcloudbase.com/cloudsearch?keywords=" +
            encodeURIComponent(keyword) +
            "&type=10";


        fetch(url)

            .then(function(response) {

                if (!response.ok) {

                    throw new Error("服务器返回状态码：" + response.status);

                }

                return response.json();

            })

            .then(function(data) {

                console.log("网易云音乐搜索结果：", data);

                handleAlbumSearch(data);

            })

            .catch(function(error) {

                console.error("专辑搜索失败：", error);

                searchResult.innerHTML =
                    "<p>搜索失败：" + error.message + "</p>" +
                    "<p>请确认网易云 API 正在运行</p>";

            });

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

    });


    // ===== 选择专辑 =====

    searchResult.addEventListener("click", function(event) {

        var item = event.target.closest(".search-item");

        if (item === null) {

            return;

        }

        var index = Number(item.getAttribute("data-index"));

        selectedAlbum = foundAlbums[index];

        if (!selectedAlbum) {

            return;

        }

        selectTip.textContent =
            "已选择：" + selectedAlbum.name + "，请点击九宫格中的位置";

    });



// ===== 将专辑添加到九宫格 =====

gridItems.forEach(function(item) {

    item.addEventListener("click", function() {

        if (selectedAlbum === null) {

            return;

        }

        var albumInfo = item.querySelector(".album-info");

        // 通过腾讯云图片代理获取封面
        var imageProxyUrl =
            "https://net-prawn-d5gbxb1xeb98c24d6-1571441521.ap-shanghai.app.tcloudbase.com/cloudsearch?image=" +
            encodeURIComponent(selectedAlbum.cover);

        albumInfo.innerHTML =

            "<img crossorigin='anonymous' src='" + imageProxyUrl + "' alt='专辑封面'>" +

            "<h4>" + selectedAlbum.name + "</h4>" +

            "<p>" + selectedAlbum.artist + "</p>";


        // 添加完成后清空选择
        selectedAlbum = null;

        selectTip.textContent = "添加成功";

    });

});



    console.log("Album Grid 初始化成功");

}


// ===== 等待 HTML 加载完成 =====

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initPage);

} else {

    initPage();

}


// ===== 九宫格自定义编辑功能 =====

var editSlot = document.getElementById("edit-slot");
var editTitle = document.getElementById("edit-title");
var editBackground = document.getElementById("edit-background");
var editTextColor = document.getElementById("edit-text-color");
var applyCustom = document.getElementById("apply-custom");

// 将 RGB 颜色转换成 HEX 格式
function rgbToHex(color) {
    var values = color.match(/\d+/g);

    if (!values || values.length < 3) {
        return "#ffffff";
    }

    return "#" + values.slice(0, 3).map(function(value) {
        return Number(value).toString(16).padStart(2, "0");
    }).join("");
}

// 根据选择的格子，读取当前设置
function loadCustomSettings() {
    var slot = editSlot.value;
    var item = document.querySelector(
        '.grid-item[data-slot="' + slot + '"]'
    );

    var title = item.querySelector(".theme-name");

    editTitle.value = title.textContent;

    editBackground.value = rgbToHex(
        getComputedStyle(item).backgroundColor
    );

    editTextColor.value = rgbToHex(
        getComputedStyle(item).color
    );
}

// 切换格子时，更新编辑面板
editSlot.addEventListener("change", function() {
    loadCustomSettings();
});

// 点击应用修改
applyCustom.addEventListener("click", function() {
    var slot = editSlot.value;

    var item = document.querySelector(
        '.grid-item[data-slot="' + slot + '"]'
    );

    // 修改标题
    var title = item.querySelector(".theme-name");
    title.textContent = editTitle.value;

    // 修改背景颜色
    item.style.backgroundColor = editBackground.value;

    // 修改文字颜色
    item.style.color = editTextColor.value;

    // 让格子内部的文字也使用自定义颜色
    var textElements = item.querySelectorAll(
        "h3, .album-info h4, .album-info p"
    );

    for (var i = 0; i < textElements.length; i++) {
        textElements[i].style.color = editTextColor.value;
    }
});

// 页面加载后，读取第一个格子的设置
loadCustomSettings();
