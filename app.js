// npm - global command, comes with node
// npm --version

// local dependency - use it only in this particular project
// npm i <packageName>

// global dependency - use it in any project
// npm install -g <packageName>
// sudo install -g <packageName> (mac)

//WHY DO WE NEED TO USE PACKAGES

// In backend development, we use packages because 
// they provide code that other developers have already written, 
// so we don't have to build everything from scratch.
// Some commonly used backend packages(THEY SAVE TIME,RELIABILITY,PRODUCTIVITY)
// Package	Purpose
// Express	Building backend servers
// Mongoose	Working with MongoDB

const _=require('lodash');//calling the lodash package
const items=[1,[2,[3,[3,[4]]]]]
const newItems=_.flattenDeep(items)// makes the array to be flattened like [1,2,3,4]
console.log(newItems)
console.log('hello world')

//So package json allows us to share files with users 
//without sharing the massive node_modules files the 
//package json consists of the packages or dependencies(aka files or modules)
//which the user can install after cloning our repo 
//then the user can easily install the dependencies
//by running npm install .
// Due to this package.json is important

//Nodemon->Automatically restarts the server when code changes.
//npm->	Package manager for installing dependencies.