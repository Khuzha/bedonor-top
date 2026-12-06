#!/bin/sh
# Print one creation batch in a compact, copyable form: id | parent | summary | labels | release, then the description.
node "$(dirname "$0")/plan.js" batch "$1" | python3 -c '
import json, sys
for d in json.load(sys.stdin):
    print("#####", d["id"], "|", d["parent"], "|", d["summary"], "|", ",".join(d["labels"]), "|", d["additional_fields"]["fixVersions"][0]["name"])
    print(d["description"].replace("> Before starting:", "<GATE>").split("<GATE>")[0] + "<GATE>")
'
