const trimTitle = (title, maxWords = 7) => {
    const words = title.split(" ");
    return words.length > maxWords
        ? words.slice(0, maxWords).join(" ") + "..."
        : title;
};

export default trimTitle;
