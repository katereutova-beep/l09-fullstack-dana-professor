# Round trip: "Does it contain nuts?"

```mermaid
sequenceDiagram
    participant P as Phone
    participant S as Pages (static site on Cloudflare)
    participant W as Worker (the chef)
    P->>S: open the page
    S-->>P: index.html
    P->>W: GET ?dish=1
    W-->>P: JSON {dish, nuts, answer}
```
