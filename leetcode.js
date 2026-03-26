document.addEventListener("DOMContentLoaded",function() {
    

    const searchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector(".stats-container");
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");
    const cardStartContainer = document.querySelector(".stats-card");

    //return true or false based on a regex
    function validateUsername(username){
        
        if(username.trim()===""){
            alert("username should not be empty");
            return false; 
        }
        const regex=/^[a-zA-Z0-9-]{1,15}$/;
        const isMatching = regex.test(username);
        if(!isMatching){
            alert("Invalid Username");
        }
        return isMatching;
    }

    async function fetchUserDetail(username) {
        const url = `https://leetcode-api-faisalshohag.vercel.app/${username}`
        try{
            searchButton.textContent = "Searching...";
            searchButton.disabled=true;

            const response = await fetch(url);
            // const proxyUrl = 'https://cors-anywhere.herokuapp.com/'
            // const targetUrl = 'https://leetcode.com/graphql/';
            // concatenate url : https://cors-anywhere.herokuapp.com/https://leetcode-stats-api.herokuapp.com/
        //  const myHeaders = new Headers();
        // myHeaders.append("content-type","application/json");

        // const graphql = JSON.stringify({
        //   query:"\n    query userProfileUserQuestionProgressV2($userSlug: String!) {\n  userProfileUserQuestionProgressV2(userSlug: $userSlug) {\n    numAcceptedQuestions {\n      count\n      difficulty\n    }\n    numFailedQuestions {\n      count\n      difficulty\n    }\n    numUntouchedQuestions {\n      count\n      difficulty\n    }\n    userSessionBeatsPercentage {\n      difficulty\n      percentage\n    }\n    totalQuestionBeatsPercentage\n  }\n}\n    ",
        //   variables:{ "username":`${username}`}
        // })
        // const requestOptions = {
        //     method:"POST",
        //     headers:myHeaders,
        //     body: graphql,
        //     redirect:"follow"
        // };
        // const response = await fetch( proxyUrl+targetUrl,requestOptions);    
        if(!response.ok){
                throw new Error("Unable to fetch the user details");
            }
            const parsedData = await response.json();
            console.log("Logging data:",parsedData);
            
            displayUserData(parsedData);
        }
        catch(error){
            statsContainer.innerHTML = `<p>${error.message}</p>`
            // statsContainer.innerHTML = `<p>No data Found</p>`
        }
        finally{
            searchButton.textContent = "Search";
            searchButton.disabled = false;
        }
    }

    function updateProgress(solved, total, label, circle){
        const progressDegree = total===0?0:(solved/total)*100;
        circle.style.setProperty("--progress-degree", `${progressDegree}%`);
        label.textContent = `${solved}/${total}`;
        console.log(label);
    }

    function displayUserData(parsedData){
        const totalQues = parsedData.totalQuestions;
        const totalHardQues = parsedData.totalHard;
        const totalEasyQues = parsedData.totalEasy;
        const totalMediumQues = parsedData.totalMedium;

        const totalQuesSolved =parsedData.totalSolved;
        const totalEasySolved = parsedData.easySolved;
        const totalMediumSolved = parsedData.mediumSolved;
        const totalHardSolved = parsedData.hardSolved;
 
        updateProgress(totalEasySolved, totalEasyQues, easyLabel, easyProgressCircle);
        updateProgress(totalMediumSolved, totalMediumQues, mediumLabel, mediumProgressCircle);
        updateProgress(totalHardSolved, totalHardQues, hardLabel, hardProgressCircle);
        
        const cardData =[
            {label: "Total Submissions", value:parsedData.totalSolved},
            {label: "Total Easy Submissions", value:parsedData.easySolved},
            {label: "Total Medium Submissions", value:parsedData.mediumSolved},
            {label: "Total Hard Submissions", value:parsedData.hardSolved},
            {label: "Acceptance Rate(in %)", value:parsedData.acceptanceRate},
            {label: "Rank", value:parsedData.ranking}
        ];
        console.log(cardData);

        cardStartContainer.innerHTML =cardData.map(
            data=>
                   `<div class="card">
                   <h3>${data.label}</h3>
                   <p>${data.value}</p>
                   </div>`
        ).join("")
    }

    // function displayUserData(parsedData){
    //     const totalQues = parsedData.data.allQuestionCount[0].count;
    //     const totalEasyQues = parsedData.data.allQuestionCount[1].count;
    //     const totalMediumQues = parsedData.data.allQuestionCount[2].count;
    //     const totalHardQues = parsedData.data.allQuestionCount[3].count;

    //     const solvedTotalQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[0].count;
    //     const solvedTotalEasyQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[1].count;
    //     const solvedTotalMediumQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[2].count;
    //     const solvedTotalHardQues = parsedData.data.matchedUser.submitStats.acSubmissionNum[3].count;

    //     updateProgress(solvedTotalEasyQues, totalEasyQues, easyLabel, easyProgressCircle);
    //     updateProgress(solvedTotalMediumQues, totalMediumQues, mediumLabel, mediumProgressCircle);
    //     updateProgress(solvedTotalHardQues, totalHardQues, hardLabel, hardProgressCircle);


    // }

    searchButton.addEventListener('click',function(){
        const username=usernameInput.value;
        console.log("loggin username:",username);
        if(validateUsername(username)){
            fetchUserDetail(username);
        }
    })
})
