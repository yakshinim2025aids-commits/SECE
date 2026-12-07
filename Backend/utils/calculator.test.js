const add=require('./calculator')
test("should add 2 members",()=>{
    const res=add(88,99)
    expect(res).toBe(187) // compare primitive type

    expect({name:"Prabhu"}).toEqual({name:"Prabhu"})  //to compare object and arrays
    expect (10).toBeGreaterThan(5);
    expect(true).toBeTruthy();
    expect(false).toBeFalsy();
    expect(null).toBeNull();
    expect([1,2,3]).toContain(2);
})