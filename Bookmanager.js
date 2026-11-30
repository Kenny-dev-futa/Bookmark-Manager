const mainSection = document.getElementById("main-section");
const formSection = document.getElementById("form-section");
const bookmarkListSection = document.getElementById("bookmark-list-section");
const addBookmarkButton = document.getElementById("add-bookmark-button");
const closeFormButton = document.getElementById("close-form-button");
const addBookmarkButtonForm = document.getElementById("add-bookmark-button-form");
const nameInput = document.getElementById("name");
const urlInput = document.getElementById("url");
const categoryDropdown = document.getElementById("category-dropdown");
const categoryList = document.getElementById("category-list");
const viewCategoryButton = document.getElementById("view-category-button");
const closeListButton = document.getElementById("close-list-button");
const deleteBookmarkButton = document.getElementById("delete-bookmark-button");

const categoryNames = document.querySelectorAll(".category-name");


function getBookmarks() {
  try {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks"));

    if (
      Array.isArray(bookmarks) &&
      bookmarks.every(
        bookmark =>
          bookmark &&
          typeof bookmark === "object" &&
          typeof bookmark.name === "string" &&
          typeof bookmark.category === "string" &&
          typeof bookmark.url === "string"
      )
    ) {
      return bookmarks;
    }

    return [];
  } catch (error) {
    return [];
  }
};


function displayOrCloseForm() {
  mainSection.classList.toggle("hidden");
  formSection.classList.toggle("hidden");
};


addBookmarkButton.addEventListener("click", () => {
  categoryNames.forEach(categoryName => {
    categoryName.textContent = categoryDropdown.value;
  });

  displayOrCloseForm();
});

closeFormButton.addEventListener("click", () => {
  displayOrCloseForm();
});


addBookmarkButtonForm.addEventListener("click", () => {
  const bookmarks = getBookmarks();

  const newBookmark = {
    name: nameInput.value,
    category: categoryDropdown.value,
    url: urlInput.value
  };

  bookmarks.push(newBookmark);

  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));

  nameInput.value = "";
  urlInput.value = "";

  displayOrCloseForm();
});


function displayOrHideCategory() {
  mainSection.classList.toggle("hidden");
  bookmarkListSection.classList.toggle("hidden");
};


function displayBookmarks() {
  const selectedCategory = categoryDropdown.value;

  const bookmarks = getBookmarks();

  const filteredBookmarks = bookmarks.filter(
    bookmark => bookmark.category === selectedCategory
  );

  categoryList.innerHTML = "";

  if (filteredBookmarks.length === 0) {
    categoryList.innerHTML = "<p>No Bookmarks Found</p>";
    return;
  }

  filteredBookmarks.forEach(bookmark => {
    const radioButton = document.createElement("input");

    radioButton.type = "radio";
    radioButton.id = bookmark.name;
    radioButton.value = bookmark.name;
    radioButton.name = "bookmark";

    const label = document.createElement("label");
    label.htmlFor = bookmark.name;

    const link = document.createElement("a");
    link.textContent = bookmark.name;
    link.href = bookmark.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    label.appendChild(link);

    categoryList.appendChild(radioButton);
    categoryList.appendChild(label);
  });
};


viewCategoryButton.addEventListener("click", () => {
  categoryNames.forEach(categoryName => {
    categoryName.textContent = categoryDropdown.value;
  });

  displayBookmarks();

  displayOrHideCategory();
});


closeListButton.addEventListener("click", () => {
  displayOrHideCategory();
});


deleteBookmarkButton.addEventListener("click", () => {
  const selectedBookmark = document.querySelector(
    'input[name="bookmark"]:checked'
  );

  if (!selectedBookmark) {
    return;
  }

  const selectedCategory = categoryDropdown.value;
  const selectedName = selectedBookmark.value;

  const bookmarks = getBookmarks();

  const updatedBookmarks = bookmarks.filter(
    bookmark =>
      !(
        bookmark.name === selectedName &&
        bookmark.category === selectedCategory
      )
  );

  localStorage.setItem("bookmarks", JSON.stringify(updatedBookmarks));

  displayBookmarks();
});