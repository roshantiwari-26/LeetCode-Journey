"use strict";
function groupAnagrams(strs) {
    const map = new Map();
    for (let i = 0; i < strs.length; i++) {
        const sorted = strs[i].split("").sort().join("");
        if (!map.has(sorted)) {
            map.set(sorted, []);
        }
        map.get(sorted)?.push(strs[i]);
    }
    console.log(Array.from(map.values()));
}
groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);
