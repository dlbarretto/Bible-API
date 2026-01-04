// Bible Books Array with chapter counts
var bibleBooks = [
    { name: "Genesis", chapters: 50, testament: "old" },
    { name: "Exodus", chapters: 40, testament: "old" },
    { name: "Leviticus", chapters: 27, testament: "old" },
    { name: "Numbers", chapters: 36, testament: "old" },
    { name: "Deuteronomy", chapters: 34, testament: "old" },
    { name: "Joshua", chapters: 24, testament: "old" },
    { name: "Judges", chapters: 21, testament: "old" },
    { name: "Ruth", chapters: 4, testament: "old" },
    { name: "1 Samuel", chapters: 31, testament: "old" },
    { name: "2 Samuel", chapters: 24, testament: "old" },
    { name: "1 Kings", chapters: 22, testament: "old" },
    { name: "2 Kings", chapters: 25, testament: "old" },
    { name: "1 Chronicles", chapters: 29, testament: "old" },
    { name: "2 Chronicles", chapters: 36, testament: "old" },
    { name: "Ezra", chapters: 10, testament: "old" },
    { name: "Nehemiah", chapters: 13, testament: "old" },
    { name: "Esther", chapters: 10, testament: "old" },
    { name: "Job", chapters: 42, testament: "old" },
    { name: "Psalm", chapters: 150, testament: "old" },
    { name: "Proverbs", chapters: 31, testament: "old" },
    { name: "Ecclesiastes", chapters: 12, testament: "old" },
    { name: "Song of Solomon", chapters: 8, testament: "old" },
    { name: "Isaiah", chapters: 66, testament: "old" },
    { name: "Jeremiah", chapters: 52, testament: "old" },
    { name: "Lamentations", chapters: 5, testament: "old" },
    { name: "Ezekiel", chapters: 48, testament: "old" },
    { name: "Daniel", chapters: 12, testament: "old" },
    { name: "Hosea", chapters: 14, testament: "old" },
    { name: "Joel", chapters: 3, testament: "old" },
    { name: "Amos", chapters: 9, testament: "old" },
    { name: "Obadiah", chapters: 1, testament: "old" },
    { name: "Jonah", chapters: 4, testament: "old" },
    { name: "Micah", chapters: 7, testament: "old" },
    { name: "Nahum", chapters: 3, testament: "old" },
    { name: "Habakkuk", chapters: 3, testament: "old" },
    { name: "Zephaniah", chapters: 3, testament: "old" },
    { name: "Haggai", chapters: 2, testament: "old" },
    { name: "Zechariah", chapters: 14, testament: "old" },
    { name: "Malachi", chapters: 4, testament: "old" },
    { name: "Matthew", chapters: 28, testament: "new" },
    { name: "Mark", chapters: 16, testament: "new" },
    { name: "Luke", chapters: 24, testament: "new" },
    { name: "John", chapters: 21, testament: "new" },
    { name: "Acts", chapters: 28, testament: "new" },
    { name: "Romans", chapters: 16, testament: "new" },
    { name: "1 Corinthians", chapters: 16, testament: "new" },
    { name: "2 Corinthians", chapters: 13, testament: "new" },
    { name: "Galatians", chapters: 6, testament: "new" },
    { name: "Ephesians", chapters: 6, testament: "new" },
    { name: "Philippians", chapters: 4, testament: "new" },
    { name: "Colossians", chapters: 4, testament: "new" },
    { name: "1 Thessalonians", chapters: 5, testament: "new" },
    { name: "2 Thessalonians", chapters: 3, testament: "new" },
    { name: "1 Timothy", chapters: 6, testament: "new" },
    { name: "2 Timothy", chapters: 4, testament: "new" },
    { name: "Titus", chapters: 3, testament: "new" },
    { name: "Philemon", chapters: 1, testament: "new" },
    { name: "Hebrews", chapters: 13, testament: "new" },
    { name: "James", chapters: 5, testament: "new" },
    { name: "1 Peter", chapters: 5, testament: "new" },
    { name: "2 Peter", chapters: 3, testament: "new" },
    { name: "1 John", chapters: 5, testament: "new" },
    { name: "2 John", chapters: 1, testament: "new" },
    { name: "3 John", chapters: 1, testament: "new" },
    { name: "Jude", chapters: 1, testament: "new" },
    { name: "Revelation", chapters: 22, testament: "new" }
];

// Available translations
var availableTranslations = [
    { code: 'kjv', name: 'King James Version (KJV)' },
    { code: 'web', name: 'World English Bible (WEB)' },
    { code: 'clementine', name: 'Clementine Latin Vulgate' },
    { code: 'almeida', name: 'João Ferreira de Almeida (Portuguese)' },
    { code: 'rccv', name: 'Romanian Corrected Cornilescu Version' }
];

// Popular verses for random selection
var popularVerses = [
    "John 3:16",
    "Psalm 23:1",
    "Proverbs 3:5-6",
    "Romans 8:28",
    "Philippians 4:13",
    "Jeremiah 29:11",
    "Matthew 11:28",
    "Isaiah 41:10",
    "Romans 12:2",
    "Joshua 1:9",
    "Proverbs 16:3",
    "Psalm 46:1",
    "Matthew 6:33",
    "2 Corinthians 5:7",
    "Ephesians 2:8-9"
];

// Store keyword search results
var keywordSearchResults = [];
var currentPage = 1;
var resultsPerPage = 20;
var currentSearchKeyword = '';
var selectedTranslation = 'kjv';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    populateBibleDropdown();
    populateTranslationDropdown();
    setupEventListeners();
    AOS.init({
        duration: 800,
        easing: 'ease-out-quart',
        offset: 120,
        once: true,
        mirror: false
    });
});

// Populate translation dropdown
function populateTranslationDropdown() {
    var select = document.getElementById('translationSelect');
    select.innerHTML = '';
    
    availableTranslations.forEach(function(trans) {
        var option = document.createElement('option');
        option.value = trans.code;
        option.textContent = trans.name;
        select.appendChild(option);
    });
    
    select.value = selectedTranslation;
}

// Update selected translation
function updateTranslation() {
    selectedTranslation = document.getElementById('translationSelect').value;
}

// Show custom modal with styled design
function showCustomModal(title, message) {
    document.getElementById('customModalHeader').textContent = title;
    document.getElementById('customModalBody').textContent = message;
    document.getElementById('customModalOverlay').classList.add('show');
}

// Close custom modal
function closeCustomModal() {
    document.getElementById('customModalOverlay').classList.remove('show');
}

// Show chapters modal
function showChaptersModal(book) {
    document.getElementById('chaptersModalHeader').textContent = book.name + ' - Select Chapter';
    
    var grid = document.getElementById('chaptersModalGrid');
    grid.innerHTML = '';
    
    for (var i = 1; i <= book.chapters; i++) {
        var chapterDiv = document.createElement('div');
        chapterDiv.className = 'chapter-item';
        chapterDiv.textContent = 'Ch ' + i;
        chapterDiv.setAttribute('data-book', book.name);
        chapterDiv.setAttribute('data-chapter', i);
        chapterDiv.onclick = function() {
            var bookName = this.getAttribute('data-book');
            var chapter = this.getAttribute('data-chapter');
            fetchChapter(bookName, chapter);
            closeChaptersModal();
            toggleBibleDropdown();
        };
        grid.appendChild(chapterDiv);
    }
    
    document.getElementById('chaptersModalOverlay').classList.add('show');
}

// Close chapters modal
function closeChaptersModal() {
    document.getElementById('chaptersModalOverlay').classList.remove('show');
}

// Populate Bible Dropdown
function populateBibleDropdown() {
    var oldTestament = document.getElementById('oldTestamentBooks');
    var newTestament = document.getElementById('newTestamentBooks');
    
    oldTestament.innerHTML = '';
    newTestament.innerHTML = '';
    
    for (var i = 0; i < bibleBooks.length; i++) {
        var book = bibleBooks[i];
        var bookDiv = createBookElement(book);
        
        if (book.testament === 'old') {
            oldTestament.appendChild(bookDiv);
        } else {
            newTestament.appendChild(bookDiv);
        }
    }
}

// Create Book Element
function createBookElement(book) {
    var bookDiv = document.createElement('div');
    bookDiv.className = 'book-item';
    bookDiv.innerHTML = book.name;
    bookDiv.onclick = function() {
        showChaptersModal(book);
    };
    
    return bookDiv;
}

// Toggle Bible Dropdown
function toggleBibleDropdown() {
    var dropdown = document.getElementById('bibleDropdown');
    dropdown.classList.toggle('show');
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBible();
        }
    });
    
    document.getElementById('translationSelect').addEventListener('change', updateTranslation);
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        var dropdown = document.getElementById('bibleDropdown');
        var searchWrapper = document.querySelector('.bible-search-wrapper');
        var browseButton = document.querySelector('.btn-outline-secondary');
        
        if (!searchWrapper.contains(e.target) && !browseButton.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });
}

// Search Bible
function searchBible() {
    var searchInput = document.getElementById('searchInput').value.trim();
    
    if (!searchInput) {
        showCustomModal(
            '⚠️ Search Required',
            'Please enter a keyword or verse reference to search. You can also browse books directly using the "Browse Books of the Bible" button below.'
        );
        return;
    }
    
    showLoading();
    
    // Check if it's a verse reference or keyword
    var versePattern = /^[0-9]?\s?[a-zA-Z]+\s?\d+:\d+(-\d+)?$/;
    
    if (versePattern.test(searchInput)) {
        fetchVerse(searchInput);
    } else {
        // Keyword/phrase search (case-insensitive)
        currentSearchKeyword = searchInput;
        searchByKeywordInAllBooks(searchInput.toLowerCase());
    }
}

// Search by keyword - searches through entire text including phrases
function searchByKeywordInAllBooks(keyword) {
    keywordSearchResults = [];
    var processedBooks = 0;
    var totalBooks = bibleBooks.length;
    
    // Search ALL books (both Old and New Testament)
    var allBooksInOrder = bibleBooks;
    
    var container = document.getElementById('resultsContainer');
    container.innerHTML = `
        <div class="spinner-container">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
            <p class="mt-3 text-center"><strong>Searching for "${currentSearchKeyword}" in the entire Bible...</strong></p>
            <p class="text-center text-muted">Scanning all 66 books and their chapters. This may take a moment.</p>
            <div class="progress mt-3" style="max-width: 400px; margin: 0 auto;">
                <div class="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" 
                     style="width: 0%" id="searchProgress"></div>
            </div>
        </div>`;
    
    // Process books sequentially to avoid overwhelming the API
    function processNextBook(index) {
        if (index >= allBooksInOrder.length) {
            // All books processed
            finishSearch();
            return;
        }
        
        var book = allBooksInOrder[index];
        var chapterPromises = [];
        
        for (var chapter = 1; chapter <= book.chapters; chapter++) {
            var reference = book.name + ' ' + chapter;
            var url = "https://bible-api.com/" + encodeURIComponent(reference) + "?translation=" + selectedTranslation;
            
            chapterPromises.push(
                fetch(url)
                    .then(function(res) { return res.json(); })
                    .then(function(data) {
                        if (data.verses) {
                            var bookName = data.verses[0].book_name;
                            var bookInfo = bibleBooks.find(function(b) { return b.name === bookName; });
                            
                            return data.verses.filter(function(verse) {
                                // Case-insensitive search - convert both to lowercase
                                var verseTextLower = verse.text.toLowerCase();
                                var keywordLower = keyword.toLowerCase();
                                return verseTextLower.includes(keywordLower);
                            }).map(function(verse) {
                                return {
                                    reference: verse.book_name + ' ' + verse.chapter + ':' + verse.verse,
                                    text: verse.text,
                                    book: verse.book_name,
                                    chapter: verse.chapter,
                                    verse: verse.verse,
                                    testament: bookInfo ? bookInfo.testament : 'old'
                                };
                            });
                        }
                        return [];
                    })
                    .catch(function(err) {
                        console.error('Error fetching:', err);
                        return [];
                    })
            );
        }
        
        Promise.all(chapterPromises).then(function(results) {
            // Add results from this book
            results.forEach(function(chapterResults) {
                keywordSearchResults = keywordSearchResults.concat(chapterResults);
            });
            
            // Update progress
            processedBooks++;
            var progress = Math.round((processedBooks / totalBooks) * 100);
            var progressBar = document.getElementById('searchProgress');
            if (progressBar) {
                progressBar.style.width = progress + '%';
                progressBar.textContent = progress + '%';
            }
            
            // Process next book
            setTimeout(function() {
                processNextBook(index + 1);
            }, 100); // Small delay to avoid rate limiting
        }).catch(function(err) {
            console.error('Error processing book:', err);
            processNextBook(index + 1);
        });
    }
    
    // Start processing books
    processNextBook(0);
}

function finishSearch() {
    // Sort results
    keywordSearchResults.sort(function(a, b) {
        var bookA = bibleBooks.find(function(book) { return book.name === a.book; });
        var bookB = bibleBooks.find(function(book) { return book.name === b.book; });
        
        if (!bookA || !bookB) return 0;
        
        if (bookA.testament !== bookB.testament) {
            return bookA.testament === 'old' ? -1 : 1;
        }
        
        var indexA = bibleBooks.indexOf(bookA);
        var indexB = bibleBooks.indexOf(bookB);
        if (indexA !== indexB) {
            return indexA - indexB;
        }
        
        if (a.chapter !== b.chapter) {
            return a.chapter - b.chapter;
        }
        
        return a.verse - b.verse;
    });
    
    if (keywordSearchResults.length > 0) {
        currentPage = 1;
        displayKeywordResults();
    } else {
        displayNoResults();
    }
}

// Display keyword search results with pagination
function displayKeywordResults() {
    var container = document.getElementById('resultsContainer');
    var totalResults = keywordSearchResults.length;
    var startIndex = (currentPage - 1) * resultsPerPage;
    var endIndex = Math.min(startIndex + resultsPerPage, totalResults);
    var pageResults = keywordSearchResults.slice(startIndex, endIndex);
    
    // Get unique books that contain the keyword
    var booksWithKeyword = {};
    keywordSearchResults.forEach(function(result) {
        if (!booksWithKeyword[result.book]) {
            booksWithKeyword[result.book] = {
                name: result.book,
                testament: result.testament,
                count: 0
            };
        }
        booksWithKeyword[result.book].count++;
    });
    
    var booksList = Object.values(booksWithKeyword).sort(function(a, b) {
        if (a.testament !== b.testament) {
            return a.testament === 'old' ? -1 : 1;
        }
        var bookA = bibleBooks.find(function(book) { return book.name === a.name; });
        var bookB = bibleBooks.find(function(book) { return book.name === b.name; });
        return bibleBooks.indexOf(bookA) - bibleBooks.indexOf(bookB);
    });
    
    var html = '<div class="fade-in">';
    html += '<div class="keyword-results-header">';
    html += '<div class="keyword-results-title">Search Results for "' + currentSearchKeyword + '"</div>';
    html += '<div class="results-count">' + totalResults + ' verses found in ' + booksList.length + ' books</div>';
    html += '</div>';
    
    // Display books summary
    html += '<div class="books-summary">';
    html += '<h5 class="books-summary-title">📚 Books containing "' + currentSearchKeyword + '":</h5>';
    html += '<div class="books-summary-list">';
    booksList.forEach(function(book) {
        html += '<span class="book-tag ' + book.testament + '-testament">';
        html += book.name + ' (' + book.count + ')';
        html += '</span>';
    });
    html += '</div>';
    html += '</div>';
    
    html += '<div class="verses-section-header">Verses ' + (startIndex + 1) + '-' + endIndex + ' of ' + totalResults + ':</div>';
    
    pageResults.forEach(function(result) {
        html += '<div class="verse-result">';
        html += '<div class="verse-reference">' + result.reference + '</div>';
        html += '<div class="verse-text">' + highlightKeyword(result.text, currentSearchKeyword) + '</div>';
        html += '</div>';
    });
    
    var totalPages = Math.ceil(totalResults / resultsPerPage);
    if (totalPages > 1) {
        html += '<div class="pagination-controls">';
        html += '<button class="btn btn-secondary" onclick="previousPage()" ' + (currentPage === 1 ? 'disabled' : '') + '>Previous</button>';
        html += '<span class="pagination-info">Page ' + currentPage + ' of ' + totalPages + '</span>';
        html += '<button class="btn btn-secondary" onclick="nextPage()" ' + (currentPage === totalPages ? 'disabled' : '') + '>Next</button>';
        html += '</div>';
    }
    
    html += '</div>';
    
    container.innerHTML = html;
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

// Highlight keyword in text (case-insensitive)
function highlightKeyword(text, keyword) {
    var escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var regex = new RegExp('(' + escapedKeyword + ')', 'gi');
    return text.replace(regex, '<span class="highlight">$1</span>');
}

// Pagination functions
function nextPage() {
    var totalPages = Math.ceil(keywordSearchResults.length / resultsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        displayKeywordResults();
        document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        displayKeywordResults();
        document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
    }
}

// Fetch verse from API
function fetchVerse(reference) {
    showLoading();
    var url = "https://bible-api.com/" + encodeURIComponent(reference) + "?translation=" + selectedTranslation;
    
    fetch(url)
        .then(function(res) { return res.json(); })
        .then(function(data) {
            displayVerseResult(data);
        })
        .catch(function() {
            displayError();
        });
}

// Display single verse result
function displayVerseResult(data) {
    var container = document.getElementById('resultsContainer');
    
    if (!data.reference || !data.verses || data.verses.length === 0) {
        displayNoResults();
        return;
    }
    
    var html = '<div class="verse-result fade-in">';
    html += '<div class="verse-reference">' + data.reference + '</div>';
    html += '<div class="verse-text">';
    
    for (var i = 0; i < data.verses.length; i++) {
        html += '<p>' + data.verses[i].text + '</p>';
    }
    
    html += '</div>';
    
    html += '<div class="view-options">';
    html += '<button class="btn btn-sm btn-primary" onclick="viewFullChapter(\'' + data.reference + '\')">View Full Chapter</button>';
    html += '<button class="btn btn-sm btn-outline-secondary" onclick="viewFullBook(\'' + extractBook(data.reference) + '\')">View Full Book</button>';
    html += '</div>';
    
    html += '</div>';
    
    container.innerHTML = html;
}

// Fetch entire chapter
function fetchChapter(bookName, chapter) {
    showLoading();
    var reference = bookName + ' ' + chapter;
    var url = "https://bible-api.com/" + encodeURIComponent(reference) + "?translation=" + selectedTranslation;
    
    fetch(url)
        .then(function(res) { return res.json(); })
        .then(function(data) {
            displayChapterResult(data);
        })
        .catch(function() {
            displayError();
        });
}

// Display chapter result
function displayChapterResult(data) {
    var container = document.getElementById('resultsContainer');
    
    if (!data.reference || !data.verses || data.verses.length === 0) {
        displayNoResults();
        return;
    }
    
    var html = '<div class="full-chapter-view fade-in">';
    html += '<div class="chapter-title">' + data.reference + '</div>';
    
    for (var i = 0; i < data.verses.length; i++) {
        var verse = data.verses[i];
        html += '<div class="chapter-verse">';
        html += '<span class="verse-number">' + verse.verse + '</span>';
        html += '<span>' + verse.text + '</span>';
        html += '</div>';
    }
    
    html += '<div class="view-options">';
    html += '<button class="btn btn-sm btn-outline-secondary" onclick="viewFullBook(\'' + extractBook(data.reference) + '\')">View Full Book</button>';
    html += '</div>';
    
    html += '</div>';
    
    container.innerHTML = html;
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

// View full chapter
function viewFullChapter(reference) {
    var parts = reference.split(':');
    if (parts.length > 0) {
        var bookAndChapter = parts[0].trim();
        var bookName = bookAndChapter.replace(/\d+$/, '').trim();
        var chapterMatch = bookAndChapter.match(/\d+$/);
        if (chapterMatch) {
            fetchChapter(bookName, chapterMatch[0]);
        }
    }
}

// View full book
function viewFullBook(bookName) {
    showCustomModal(
        '📖 Viewing Full Book',
        'Loading ' + bookName + ' - Chapter 1. You can navigate to other chapters by clicking "Browse Books of the Bible" and selecting different chapters from the dropdown menu.'
    );
    fetchChapter(bookName, 1);
}

// Extract book name from reference
function extractBook(reference) {
    return reference.replace(/\d+:\d+(-\d+)?/, '').replace(/\d+$/, '').trim();
}

// Get random verse
function getRandomVerse() {
    var random = popularVerses[Math.floor(Math.random() * popularVerses.length)];
    fetchVerse(random);
}

// Show loading
function showLoading() {
    var container = document.getElementById('resultsContainer');
    container.innerHTML = `
        <div class="spinner-container">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>`;
}

// Display no results
function displayNoResults() {
    var container = document.getElementById('resultsContainer');
    container.innerHTML = `
        <div class="text-center text-muted py-5">
            <h4>No results found</h4>
            <p>The word or phrase "${currentSearchKeyword}" was not found in any verses. Please try a different search term.</p>
        </div>`;
}

// Display error
function displayError() {
    var container = document.getElementById('resultsContainer');
    container.innerHTML = `
        <div class="text-center text-danger py-5">
            <h4>Failed to load verse</h4>
            <p>Please check your internet connection and try again</p>
        </div>`;
}