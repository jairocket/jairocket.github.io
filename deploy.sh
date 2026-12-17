#!/usr/bin/env sh

# abort on errors
set -e

# remove the previous build so the deploy commit always has content
rm -rf dist

# build
npm run build

# navigate into the build output directory
cd dist

# place .nojekyll to bypass Jekyll processing
echo > .nojekyll

# if you are deploying to a custom domain
# echo 'www.example.com' > CNAME

git init
git checkout -B main
git add -A
git commit -m 'deploy'

# GitHub Pages serves the site from the gh-pages branch of this repo.
# Never push the build to main: that is where the source code lives.
git push -f git@github.com:jairocket/jairocket.github.io.git main:gh-pages

cd -
