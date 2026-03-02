const users = [
    {name: 'Igor', age: 30, email:'aa@mail.com'},
    {name: 'Igor2', age: 32, email:'aa2@mail.com'},
    {name: 'Igor3', age: 33, email:'aa3@mail.com'},
]


module.exports ={
    test(){
        // return  'Hello world'
        return {
            count: Math.trunc(Math.random()*10),
            users: users
        }
    },
    random ({min, max, count}){
        const arr = []
        for (let i=0; i<count; i++){
            const random = Math.random()*(max-min) + min
            arr.push(random)
        }
        return arr
        // return Math.floor(Math.random() * (max - min)) + min;
    },
    addTestUser({user:{name, email}}){
        const user ={
            name, email,
            age: Math.ceil(Math.random()*10),
        }
        console.log(user)

        users.push(user)
        console.log(users)
        return user

    }
}