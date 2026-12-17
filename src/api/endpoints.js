// nu este safe sa punem cheia aici , ideal este sa fie stocata pe un server
const API_KEY = "0c63f70b-18f2-44ba-ad00-6e3182c4791e";

//functie care returneaza end point ul pentru anumita categorie de stiri

// default parameters -pageNumber si pageSize au valori default, astfel incat daca nu le specificam o valoare, la apel vor primii automat valori default

export function getNewsCategoriesEndpoint(
  category,
  pageNumber = 1,
  pageSize = 20,
) {
  //construim query string ul , el va contine APY key ul , sectiunea , optiune de afisare a campului stirii precum si numarul de elemente si nr paginii

  const queryParams = `?api-key=${API_KEY}&section=${category}&show-fields=all&page-size=${pageSize}&page=${pageNumber}`;

  //returnam link ul aferent API ului the guardian
  return `https://content.guardianapis.com/search${queryParams}`;
}

export function getNewsDetailsEndpoint(newsId) {
  // consturim query string ul ce va contine api key ul si optiunea de afisare a campurilor stirii

  const queryParams = `?api-key=${API_KEY}&show-fields=all`;

  return `https://content.guardianapis.com/${newsId}${queryParams}`;
}
