export type Quiz = {
    name: string;
    showDelete: boolean;
    color: string;
};

export const deleteQuiz = (
    quizzes: Quiz[]
    , quizToDelete: Quiz
): Quiz[] => quizzes.filter(
    q => q !== quizToDelete
);

export const addQuiz = (
    quizzes: Quiz[] 
    , newQuizName: string
): Quiz[] => [
    ...quizzes
    , {
        name: newQuizName
        , showDelete: newQuizName === "Funny Quiz"
            ? true
            : false
        , color: newQuizName === "Funny Quiz"
            ? "purple"
            : "darkgreen"
    }
];