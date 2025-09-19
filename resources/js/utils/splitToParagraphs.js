const splitToParagraphs = (text, perChunk = 45) =>
    text
        .split(" ")
        .reduce((acc, word, i) => {
            const chunkIndex = Math.floor(i / perChunk);
            acc[chunkIndex] = (acc[chunkIndex] || "") + word + " ";
            return acc;
        }, [])
        .map((p) => p.trim());

export default splitToParagraphs;
