# Description

Recipe SPA. Shows categories on Home Page, each category then opens a new Page with a list of recipes. Each recipe card is clickable into a new page with a recipe that consists of an image, directions and ingredients and measurements. Supposed to have a separate Favorites page which I didn't get to finish. No search bar either.
Uses react-bootstrap, react-router-dom, context provider for favorites.

# Reflection

The most challenging is still the context, I think I've created one, but didn't have enough time to use it. No local storage either. Still not 100% grasping when to useState and useEffect. It's more of a 'I've got a feeling I need something' than actual understanding of when it's needed. It seems that I'll need to use Promise.all for fetching API for my favorites list and that's where I got stuck and have not been able to proceed (though i found an article on Medium on that, didn't get the time to try).
For the custom Hook I've used lesson example. Tried grasping the concept, but async functions are still a harder to understand, hence why got stuck at another one. I don't think I've got to use state outside the hook, only inside the context.