let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editingId = null;

function handleSubmit() {
    let title = document.getElementById("title").value.trim();
    let artist = document.getElementById("artist").value.trim();

    if (!title || !artist) {
        alert("Không được để trống!");
        return;
    }

    let nameCopy = songs.some(s =>
        s.title.toLowerCase() === title.toLowerCase() && s.id !== editingId
    );

    if (nameCopy) {
        alert("Tên bài hát đã tồn tại!");
        return;
    }

    if (editingId !== null) {
        let index = songs.findIndex(s => s.id === editingId);

        songs[index].title = title;
        songs[index].artist = artist;

        editingId = null;

        document.getElementById("formTitle").innerText = "🎵 Thêm bài hát";
        document.getElementById("submitBtn").innerText = "Thêm";
    } else {
        let song = {
            id: Math.floor(Math.random()*99999999),
            title: title,
            artist: artist
        };

        songs.push(song);
    }

    localStorage.setItem("songs", JSON.stringify(songs));

    loadSong();
    renderSongs(songs);
}

function renderSongs(data) {
    let str = "";

    for (let i = 0; i < data.length; i++) {
        str += `
        <tr>
            <td>${data[i].id}</td>
            <td>${data[i].title}</td>
            <td>${data[i].artist}</td>
            <td>
                <button onclick="editSong(${data[i].id})">Sửa</button>
                <button onclick="deleteSong(${data[i].id})">Xóa</button>
            </td>
        </tr>
        `;
    }

    document.getElementById("songTable").innerHTML = str;
}

function loadSong() {
    document.getElementById("title").value = "";
    document.getElementById("artist").value = "";
}

function editSong(id) {
    let song = songs.find(s => s.id === id);
    if(!song){
      return;  
    }

    document.getElementById("title").value = song.title;
    document.getElementById("artist").value = song.artist;

    editingId = id;

    document.getElementById("formTitle").innerText = "Sửa bài hát";
    document.getElementById("submitBtn").innerText = "Cập nhật";
}

function deleteSong(id) {
    let confirmDelete = confirm("Bạn có chắc muốn xóa không?");
    if (!confirmDelete){
        return;
    }

    songs = songs.filter(s => s.id !== id);

    localStorage.setItem("songs", JSON.stringify(songs));

    renderSongs(songs);
}

function searchSong() {
    let findSong = document.getElementById("search").value.toLowerCase();

    let found = songs.filter(song =>
        song.title.toLowerCase().includes(findSong)
    );

    renderSongs(found);
}

renderSongs(songs);
