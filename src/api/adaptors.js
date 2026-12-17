//daca raspunsul api ului nu contine date returnam un array gol

export function getNewsList(apiResponse) {
  if (!apiResponse || !apiResponse.response) {
    return [];
  }
  //extragem datele din raspunsul api ului
  const rawNewsList = apiResponse.response.results;

  //mapam prin date si le transformam in formatul in care avem nevoie /care e mai usor de scris/citit

  const adaptedNewsList = rawNewsList.map((news) => {
    return {
      id: news.id,
      thumbnail: news.fields.thumbnail,
      title: news.fields.headline,
      description: news.fields.trailText,
    };
  });

  //returnam datele adaptate
  return adaptedNewsList;
}

export function getNewsDetails(apiResponse) {
  if (!apiResponse || !apiResponse.response) {
    return {};
  }

  const rawNewsDetails = apiResponse.response.content;

  //extragem din response campurile de interes si le salvam in cheile pe care noi le denumim cum vrem

  const adaptedNewsDetails = {
    date: rawNewsDetails.webPublicationDate,
    title: rawNewsDetails.fields.headline,
    description: rawNewsDetails.fields.trailText,
    image: rawNewsDetails.fields.main,
    content: rawNewsDetails.fields.body,
    author: rawNewsDetails.fields.byline,
    thumbnail: rawNewsDetails.fields.thumbnail,
  };

  return adaptedNewsDetails;
}
