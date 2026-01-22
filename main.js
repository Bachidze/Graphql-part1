import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import { posts, users } from './data.js';

const resolvers = {
    Query:{
        users(){
            return users
        },
        user(_,{id}){
            return users.find((u) => u.id === Number(id))
        },
        posts(){
            return posts
        }
    },

    Post:{
        user(parent){
            const user = users.find(el => el.id === parent.userId)
            return user
        }
    },

    User:{
        posts(parent){
            const postData = posts.filter(el => el.userId === parent.id)
            return postData
        }
    },

    Mutation:{
        deleteUser(_,{id}){
            const findUser = users.findIndex(el => el.id === Number(id))
            if(findUser == -1) return false
            users.splice(findUser,1)
            return true
        },
        createUser(_,{createUserdto:{name,age,isSmoker}}){
            const lastId = users[users.length - 1]?.id || 0
            const newObj = {
                id:lastId + 1,
                name,
                age,
                isSmoker
            }
            users.push(newObj)
            return "user created successfully"
        }
    }
}

const server = new ApolloServer({
    typeDefs,
    resolvers
})

const {url} = await startStandaloneServer(server)

console.log(`server running on ${url}`)