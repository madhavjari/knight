function knightMoves(src,dest){
    let allMoves = {};

    for(let i = 0; i< 8; i++){
        for(let j = 0; j < 8; j++){
            allMoves[[i,j]] = possibleMoves(i,j);
        }
    }
    let visited = {};
    let queue = [src];
    let parent = {};

    visited[src] = true;

     while(queue.length > 0){
        const currentNode = queue.shift();
        if(compareArray(currentNode,dest)){
            const path = [currentNode];
            let nodeKey = currentNode.toString();
            while(parent[nodeKey]){
                path.unshift(parent[nodeKey]);
                nodeKey = parent[nodeKey].toString();
            }
            console.log(`Shortest path (${path.length - 1} moves):`, path);
            return path;    
        };

        for(let i = 0; i<allMoves[currentNode].length; i++){
            let neighbor = allMoves[currentNode][i];
            const key = neighbor.toString();
            if(!visited[key]){
                visited[key] = true;
                parent[key] = currentNode;
                queue.push(neighbor);
            }
        }
    }
}

function possibleMoves(i,j){
    let moves = [];
    if (((i + 2) >= 0 && (j + 1) >= 0) && ((i + 2) <= 7 && (j + 1) <= 7)) {
        moves.push([i +2,j + 1]);
    }
    if (((i + 2) >= 0 && (j - 1) >= 0) && ((i + 2) <= 7 && (j - 1) <= 7)) {
        moves.push([i +2,j - 1]);
    }
    if (((i - 2) >= 0 && (j + 1) >= 0) && ((i - 2) <= 7 && (j + 1) <= 7)) {
        moves.push([i - 2,j + 1]);
    }
    if (((i - 2) >= 0 && (j - 1) >= 0) && ((i - 2) <= 7 && (j - 1) <= 7)) {
        moves.push([i - 2,j - 1]);
    }
    if (((i - 1) >= 0 && (j - 2) >= 0) && ((i - 1) <= 7 && (j - 2) <= 7)) {
        moves.push([i - 1,j - 2]);
    }
    if (((i + 1) >= 0 && (j - 2) >= 0) && ((i + 1) <= 7 && (j - 2) <= 7)) {
        moves.push([i + 1,j - 2]);
    }
    if (((i - 1) >= 0 && (j + 2) >= 0) && ((i - 1) <= 7 && (j + 2) <= 7)) {
        moves.push([i - 1,j + 2]);
    }
    if (((i + 1) >= 0 && (j + 2) >= 0) && ((i + 1) <= 7 && (j + 2) <= 7)) {
        moves.push([i + 1,j + 2]);
    }
    return moves;
}

function compareArray(arr1,arr2){
    if(arr1.length !== arr2.length)return false;
    for(let i = 0; i< arr1.length;i++){
        if(arr1[i] !== arr2[i]) return false
    }
    return true;
}

knightMoves([4,4],[1,6]);
knightMoves([0,0],[3,3]);
knightMoves([3,3],[0,0]);
knightMoves([0,0],[7,7]);