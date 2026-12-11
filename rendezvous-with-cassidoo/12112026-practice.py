# A single-digit seven-segment display counts down by one each second and stops at 0. 
# Some segments may be permanently dark. Given the lit segments recorded at 
# each tick as alphabetized letters, return every possible starting digit, 
# in ascending order, that fits the full sequence with one consistent set 
# of broken segments.

def possibleStarts(arr):
    res = []
    segments = {
        0: set("abcdef"),
        1: set("bc"),
        2: set("abdeg"),
        3: set("abcdg"),
        4: set("bcfg"),
        5: set("acdfg"),
        6: set("acdefg"),
        7: set("abc"),
        8: set("abcdefg"),
        9: set("abcdfg")
    }
    
    for start in range(len(arr) - 1, 10):
        broken = set()
        working = set()
        
        for i in range(len(arr)):
            digit = start - i
            expected = segments[digit]
            observed = set(arr[i])

            if observed - expected:
                break
            
            broken.update(expected - observed)
            working.update(observed)
            
        else:
            res.append(start)
            
    return res
    
print(possibleStarts(["acdf", "bcf", "abcd"])) # [5]
print(possibleStarts(["bc", "bc"])) # [1, 4, 8, 9]
