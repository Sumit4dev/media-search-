
import { useDispatch, useSelector } from "react-redux";
import { fetchPhotos, fetchVideos } from "../api/mediaApi.js";
import {
  
  setLoading,
  setError,
  setResults,
  
} from "../redux/features/searchSlice.js";
import { useEffect } from "react";
import ResultCard from "./ResultCard.jsx";

const ResultGrid = () => {
  const dispatch = useDispatch();
  const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search
  );

  useEffect(
    function () {
      const getData = async () => {

        if(!query)return ;
        try {
          
          dispatch(setLoading())
          let data ;
          if (activeTab === "photos") {
            let response = await fetchPhotos(query);

            data = response.results.map((item) => ({
              id: item.id,
              type: "photo",
              title: item.alt_description,
              thumbnail: item.urls.small,
              src: item.urls.full,
            }));
          }

          if (activeTab === "videos") {
            let response = await fetchVideos(query);
            data = response.videos.map((item) => ({
              id: item.id,
              type: "video",
              title: item.user.name || "video",
              thumbnail: item.image,
              src: item.video_files[0].link,
            }));
          }

          dispatch(setResults(data));
          
          
          
        } catch (error) {
          dispatch(setError(error.message));
          
        }
      };

      getData();
    },
    [query, activeTab, dispatch]
  );

  if (error) {
  return <h1>Error: {error}</h1>;
  }

  if (loading) {
  return <h1>Loading...</h1>;
  }

  return (
    <div className="text-white flex justify-center flex-wrap gap-5 rounded px-5 p-5">
      {results?.length > 0 ? (
        results.map((item, idx) => (
          
            <ResultCard  item = {item} key = {idx}  />
          
        ))
      ) : (
        <p>Type Something here...</p>
      )}
    </div>
  )
};

export default ResultGrid;
