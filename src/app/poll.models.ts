
export interface OpttionVote{
    optionText:string;
    voteCount:number;
}

export interface Poll {
    id:number;
    question:string;
    options:OpttionVote[];
}
