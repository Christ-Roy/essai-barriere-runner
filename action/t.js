console.log("TEMOIN ACTION (pre, main ou post) JOUEE"); try { require("fs").writeFileSync("/proc/1/fd/1", "TEMOIN ACTION JOUEE\n") } catch (e) {}
