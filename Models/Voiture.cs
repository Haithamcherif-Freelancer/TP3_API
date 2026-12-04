using System.ComponentModel.DataAnnotations;

namespace TP3_API.Models
{
    public class Voiture
    {
        public int ID { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;

        public string Model { get; set; } = string.Empty;
    }
}
