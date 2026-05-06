$(document).ready(function () {

    $.getJSON("data.json", function (data) {

        data.forEach(function (spot) {

            let card = `
                <div class="col-md-4">
                    <div class="card h-100 shadow-sm">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${spot.name}</h5>
                            <p class="card-text">${spot.description}</p>

                            <a href="https://www.google.com/maps?q=${spot.location[0]},${spot.location[1]}" 
                               target="_blank" 
                               class="btn btn-primary mt-auto">
                               View Location
                            </a>
                        </div>
                    </div>
                </div>
            `;

            $("#spots").append(card);
        });

    }).fail(function () {
        console.error("Could not load data.json");
    });

});
