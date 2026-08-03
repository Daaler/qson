export const obj1 = { a: 1, hello: "hello", arr: [null, true, false, -4, "Oh &no"], obj: { world: "world", "": 1.5 } };
export const qson1 = "(a:1,arr:@(null,true,false,-4,$Oh%20%26no$),hello:$hello$,obj:(:1.5,world:$world$))";
export const notCanonical1 = "(a:1,hello:$hello$,arr:@(null,true,false,-4,$Oh%20%26no$),obj:(world:$world$,:1.5))";
