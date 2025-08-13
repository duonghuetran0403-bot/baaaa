// Dữ liệu phim
const movies = [
    {
      title: "Nhà Bà Nữ",
year: 2023,
genre: ["Hài", "Tâm lý", "Gia đình"],
poster: "images/phim1.jpg", // đổi tên file đúng với ảnh bạn lưu
director: "Trấn Thành",
cast: "Trấn Thành, Lê Giang, Khả Như, Uyển Ân",
description: "Bộ phim xoay quanh câu chuyện của một gia đình bán bún bò với những mâu thuẫn, bí mật và sự gắn kết giữa các thành viên."

     },
      {
        title: "Trạng Quỳnh",
        year: 2019,
        genre: ["Hài", "Phiêu lưu", "Cổ trang"],
        poster: "images/phim2.jpg", // đổi tên file cho đúng với ảnh bạn lưu
        director: "Đức Thịnh",
        cast: "Trấn Thành, Nhã Phương, Quốc Anh, Khả Như",
        description: "Bộ phim kể về chàng Trạng Quỳnh thông minh, hóm hỉnh cùng bạn đồng hành đối đầu những thế lực gian ác, đem lại công lý và tiếng cười cho dân làng."
        
     },
     {
      title: "Mắt Biếc",
year: 2019,
genre: ["Tâm lý", "Lãng mạn", "Chính kịch"],
poster: "images/phim3.jpg", // nhớ để đúng tên file ảnh trong thư mục images
director: "Victor Vũ",
cast: "Trần Nghĩa, Trúc Anh, Nguyễn Lâm Thảo Tâm",
description: "Bộ phim chuyển thể từ tiểu thuyết của Nguyễn Nhật Ánh, kể về mối tình đơn phương của Ngạn dành cho cô bạn thanh mai trúc mã Hà Lan, đầy xúc cảm và tiếc nuối."

     }
   ];
   
   const movieList = document.getElementById("movie-list");
   const genreFilters = document.getElementById("genre-filters");
   const searchInput = document.getElementById("search-input");
   
   let selectedGenres = new Set();
   let searchKeyword = "";
   
   // 1. Hiển thị phim
   function displayMovies(list) {
     movieList.innerHTML = "";
     list.forEach(movie => {
       const card = document.createElement("div");
       card.classList.add("movie-card");
       card.innerHTML = `
         <img src="${movie.poster}" alt="${movie.title}">
         <h3>${movie.title} (${movie.year})</h3>
       `;
       card.addEventListener("click", () => openModal(movie));
       movieList.appendChild(card);
     });
   }
   
   // 2. Tạo checkbox thể loại
   function generateGenres() {
     const genres = new Set();
     movies.forEach(m => m.genre.forEach(g => genres.add(g)));
     genres.forEach(genre => {
       const label = document.createElement("label");
       const checkbox = document.createElement("input");
       checkbox.type = "checkbox";
       checkbox.value = genre;
       checkbox.addEventListener("change", () => {
         if (checkbox.checked) selectedGenres.add(genre);
         else selectedGenres.delete(genre);
         filterMovies();
       });
       label.appendChild(checkbox);
       label.appendChild(document.createTextNode(genre));
       genreFilters.appendChild(label);
       genreFilters.appendChild(document.createElement("br"));
     });
   }
   
   // 3. Lọc phim
   function filterMovies() {
     let filtered = movies.filter(m =>
       (selectedGenres.size === 0 || m.genre.some(g => selectedGenres.has(g))) &&
       (m.title.toLowerCase().includes(searchKeyword.toLowerCase()))
     );
     displayMovies(filtered);
   }
   
   // 4. Tìm kiếm (debounce)
   let debounceTimeout;
   searchInput.addEventListener("input", () => {
     clearTimeout(debounceTimeout);
   debounceTimeout = setTimeout(() => {
       searchKeyword = searchInput.value.trim();
       filterMovies();
     }, 400);
   });
   
   // 5. Modal
   const modal = document.getElementById("movie-modal");
   const closeBtn = document.querySelector(".close-btn");
   
   function openModal(movie) {
     document.getElementById("modal-poster").src = movie.poster;
     document.getElementById("modal-title").textContent = movie.title;
     document.getElementById("modal-year").textContent = "Năm: " + movie.year;
     document.getElementById("modal-director").textContent = "Đạo diễn: " + movie.director;
     document.getElementById("modal-actors").textContent = "Diễn viên: " + movie.actors;
     document.getElementById("modal-description").textContent = movie.description;
     modal.style.display = "flex";
   }
   
   closeBtn.addEventListener("click", () => modal.style.display = "none");
   modal.addEventListener("click", e => {
     if (e.target === modal) modal.style.display = "none";
   });
   
   // 6. Dark Mode
   const themeToggle = document.getElementById("theme-toggle");
   if (localStorage.getItem("theme") === "dark") {
     document.body.classList.add("dark-mode");
   }
   
   themeToggle.addEventListener("click", () => {
     document.body.classList.toggle("dark-mode");
     localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
   });
   
   // Init
   generateGenres();
   displayMovies(movies);