using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TP3_API.Models;

namespace TP3_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VoitureController : ControllerBase
    {
        public static List<Voiture> voitures = new List<Voiture>
        {
            new Models.Voiture { ID = 1, Name = "Toyota", Model = "Corolla" },
            new Models.Voiture { ID = 2, Name = "Honda", Model = "Civic" },
            new Models.Voiture { ID = 3, Name = "Ford", Model = "Mustang" }
        };


        [HttpGet("GetVoitures")]
        public ActionResult<List<Voiture>> Get()
        {
            return Ok(voitures);
        }
        // GET: Get car by ID
        [HttpGet("GetVoitureById/{id}")]
        public ActionResult<Voiture> GetVoitureById(int id)
        {
            var voiture = voitures.FirstOrDefault(v => v.ID == id);
            if (voiture == null)
            {
                return NotFound();
            }
            return Ok(voiture);
        }

        // POST: Add a new car with 2 if conditions (voiture == null) & (name required)
        [HttpPost("AddVoiture")]
        public ActionResult<Voiture> AddVoiture(Voiture voiture)
        {
            if (voiture == null)
            {
                return BadRequest("Voiture cannot be null.");
            }
            if (string.IsNullOrWhiteSpace(voiture.Name))
            {
                return BadRequest("Name is required.");
            }
            voiture.ID = voitures.Max(v => v.ID) + 1;
            voitures.Add(voiture);
            return CreatedAtAction(nameof(GetVoitureById), new { id = voiture.ID }, voiture);
        }


        // PUT: Update a car 
        [HttpPut("UpdateVoiture/{id}")]
        public IActionResult UpdateVoiture(int id, Voiture updatedVoiture)
        {
            var voiture = voitures.FirstOrDefault(v => v.ID == id);
            if (voiture == null)
            {
                return NotFound();
            }
            voiture.Name = updatedVoiture.Name;
            voiture.Model = updatedVoiture.Model;
            return NoContent();
        }

        // DELETE: Delete a car
        [HttpDelete("DeleteVoiture/{id}")]
        public IActionResult DeleteVoiture(int id)
        {
            var voiture = voitures.FirstOrDefault(v => v.ID == id);
            if (voiture == null)
            {
                return NotFound();
            }
            voitures.Remove(voiture);
            return NoContent();
        }
    }

}
