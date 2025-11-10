This is an incidents display app for front end coding challenge from Honeywell.
It displays a list of incidents fetched from a fake API, with responsive review.

How to build and run?
Need to have Node.js and npm installed, unzip the files into a new directory, open that directory in terminal and cd to that directory, run `npm install` to install dependencies, and run `npm run dev` to launch the app in browser.

Deploy method:
To deploy the app I would use a modern CI/CD pipeline. Hosting I will choose vercel, render these cloud platform to host the app, the code will be imported into github repo first. Connect to vercel or render with git repo, configure the pipeline to automatically trigger on every git push to main branch. The pipeline should run `npm install` then run `npm run build` to create optimized build of the app. Also the pipeline should integrated with unit testing, integration testing, or E2E testing to ensure no regression bugs introduced. If anything went wrong, should rollback to the last version of the app for clients.

Time spend on this tasks are around 3 hours.
