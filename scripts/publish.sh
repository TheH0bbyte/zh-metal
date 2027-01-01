#!/bin/sh
# Builds the site and puts the result on the gh-pages branch, which GitHub Pages serves. Run `npm run check` first.
set -e
cd "$(dirname "$0")/.."
remote=$(git remote get-url origin); name=$(git config user.name); mail=$(git config user.email)
[ "$name" = H0bbyte ] || { echo "Set the repository's own user.name and user.email first."; exit 1; }
npx astro build --silent
touch dist/.nojekyll
rm -rf .publish && mkdir .publish
export GIT_DIR="$PWD/.publish/git" GIT_WORK_TREE="$PWD/dist" TZ=UTC
git init -q -b gh-pages
git config user.name "$name"; git config user.email "$mail"; git config core.autocrlf false; git config commit.gpgsign false
git add -A -f . && git commit -q -m "Publish site"
git -c credential.helper= -c credential.helper='!gh auth git-credential' push -f "$remote" gh-pages
unset GIT_DIR GIT_WORK_TREE; rm -rf .publish
